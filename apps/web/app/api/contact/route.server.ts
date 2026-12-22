// The `.server.ts` extension keeps this route out of the static export, which
// cannot run code on a server (see pageExtensions in next.config.mjs).
import { createHash } from 'node:crypto'
import { contactEmail } from '../../data/site'
import { clientIp } from '../../lib/client-ip'
import { confirmationEmail, notificationEmail, type ContactMessage } from '../../lib/contact-emails'

const MAX_BODY_BYTES = 64 * 1024
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5

// Best effort: each server instance counts on its own. The limit that holds across
// instances is the idempotency key of the confirmation email, below.
const attempts = new Map<string, number[]>()

function isRateLimited(ip: string) {
  const now = Date.now()
  for (const [key, times] of attempts) {
    if (now - times[times.length - 1] > WINDOW_MS) attempts.delete(key)
  }
  const recent = (attempts.get(ip) ?? []).filter((time) => now - time < WINDOW_MS)
  if (recent.length >= MAX_PER_WINDOW) return true
  attempts.set(ip, [...recent, now])
  return false
}

const reply = (status: number, error?: string) =>
  Response.json(error ? { ok: false, error } : { ok: true }, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  })

function isSameOrigin(request: Request) {
  const origin = request.headers.get('origin')
  try {
    return !!origin && new URL(origin).host === request.headers.get('host')
  } catch {
    return false
  }
}

function parse(data: FormData): ContactMessage | null {
  const field = (key: string) => {
    const value = data.get(key)
    return typeof value === 'string' ? value.trim() : ''
  }
  const name = field('name').replace(/[\p{Cc}\s]+/gu, ' ')
  const email = field('email')
  const message = field('message').replace(/\r\n?/g, '\n')
  const valid =
    name.length >= 2 &&
    name.length <= 100 &&
    email.length <= 254 &&
    /^[^\s@<>(),;:"\\[\]]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(email) &&
    message.length >= 10 &&
    message.length <= 5000
  return valid ? { name, email, message, locale: field('locale') === 'en' ? 'en' : 'pt' } : null
}

const hash = (...parts: string[]) =>
  createHash('sha256').update(JSON.stringify(parts)).digest('hex')

function sendEmail(apiKey: string, idempotencyKey: string, email: Record<string, unknown>) {
  return fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': idempotencyKey,
    },
    body: JSON.stringify(email),
    signal: AbortSignal.timeout(5000),
    cache: 'no-store',
  })
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return reply(403, 'forbidden')

  if (isRateLimited(clientIp(request.headers))) return reply(429, 'rate_limited')

  const length = Number(request.headers.get('content-length'))
  if (!length || length > MAX_BODY_BYTES) return reply(413, 'too_large')

  let data: FormData
  try {
    data = await request.formData()
  } catch {
    return reply(400, 'invalid')
  }
  // Honeypot: people never see this field. Bots get a normal answer.
  if (data.get('_gotcha')) return reply(200)

  const contact = parse(data)
  if (!contact) return reply(400, 'invalid')

  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) {
    console.error('Contact form: RESEND_API_KEY is not set')
    return reply(503, 'unavailable')
  }
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || 'Dinis Félix <noreply@dinis-felix.pt>'
  const to = process.env.CONTACT_TO_EMAIL?.trim() || contactEmail

  // The message itself comes first: without it, a confirmation would be false.
  try {
    const sent = await sendEmail(
      apiKey,
      `contact-message/${hash(contact.name, contact.email, contact.message)}`,
      { from, to, reply_to: contact.email, ...notificationEmail(contact) },
    )
    if (!sent.ok) {
      console.error(`Contact form: Resend rejected the message (${sent.status})`)
      return reply(sent.status === 429 ? 429 : 502, 'send_failed')
    }
  } catch {
    console.error('Contact form: Resend could not be reached')
    return reply(502, 'send_failed')
  }

  // One confirmation per address in 24 hours (Resend keeps the key that long), so the
  // form cannot be used to flood someone else's inbox. 409 means it was already sent.
  try {
    const sent = await sendEmail(
      apiKey,
      `contact-confirmation/${hash(contact.email.toLowerCase())}`,
      { from, to: contact.email, ...confirmationEmail(contact) },
    )
    if (!sent.ok && sent.status !== 409) {
      console.error(`Contact form: Resend rejected the confirmation (${sent.status})`)
    }
  } catch {
    console.error('Contact form: the confirmation could not be sent')
  }
  return reply(200)
}
