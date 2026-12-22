import { contactEmail } from '../data/site'

export type ContactLocale = 'pt' | 'en'

export type ContactMessage = {
  name: string
  email: string
  message: string
  locale: ContactLocale
}

type EmailContent = { subject: string; text: string; html: string }

const SITE_URL = 'https://dinis-felix.pt'

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

// The confirmation goes to an address nobody has verified, so it must not carry
// text chosen by the sender: only a first name that cannot hold a link or an ad.
function safeFirstName(name: string) {
  const first = name.split(/\s+/)[0]
  return /^\p{L}[\p{L}'’-]{1,29}$/u.test(first) ? first : ''
}

function layout(lang: string, heading: string, body: string, footer: string) {
  return `<!doctype html>
<html lang="${lang}">
  <body style="margin:0;padding:32px 16px;background:#f5f3ec;font-family:Inter,Helvetica,Arial,sans-serif;color:#1c1c1a">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px">
            <tr>
              <td style="padding:40px 36px">
                <p style="margin:0 0 28px;font-size:18px;font-weight:700">Dinis Félix<span style="color:#2348e6">.</span></p>
                <h1 style="margin:0 0 20px;font-size:26px;line-height:1.25;font-weight:600">${heading}</h1>
                ${body}
              </td>
            </tr>
            <tr>
              <td style="padding:20px 36px 32px;border-top:1px solid #e8e6de;font-size:13px;line-height:1.6;color:#65665f">${footer}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`
}

const paragraph = (html: string) =>
  `<p style="margin:0 0 16px;font-size:16px;line-height:1.65">${html}</p>`

/** Automatic reply to the visitor. */
export function confirmationEmail({ name, locale }: ContactMessage): EmailContent {
  const pt = locale === 'pt'
  const first = safeFirstName(name)
  const greeting = `${pt ? 'Olá' : 'Hi'}${first ? ` ${first}` : ''},`
  const heading = pt ? 'A tua mensagem chegou.' : 'Your message has arrived.'
  const lines = pt
    ? [
        'Obrigado pelo teu contacto! A tua mensagem foi enviada com sucesso e já está na minha caixa de entrada.',
        'Vou lê-la com atenção e respondo-te em breve.',
      ]
    : [
        'Thanks for getting in touch! Your message was sent successfully and is already in my inbox.',
        'I’ll read it carefully and get back to you soon.',
      ]
  const signOff = pt ? 'Até já,' : 'Talk soon,'
  const automatic = pt
    ? 'Este é um email automático, por isso não respondas a este endereço. Se precisares de acrescentar algo, escreve para'
    : 'This is an automatic email, so please don’t reply to this address. If you need to add anything, write to'
  const ignore = pt
    ? 'Se não foste tu a preencher o formulário, podes ignorar este email.'
    : 'If you didn’t fill in the form, you can ignore this email.'

  return {
    subject: pt ? 'Recebi a tua mensagem — Dinis Félix' : 'I got your message — Dinis Félix',
    text: [
      greeting,
      ...lines,
      `${signOff}\nDinis Félix\n${SITE_URL}`,
      `${automatic} ${contactEmail}. ${ignore}`,
    ].join('\n\n'),
    html: layout(
      locale,
      heading,
      [greeting, ...lines].map((line) => paragraph(escapeHtml(line))).join('') +
        paragraph(
          `${signOff}<br><strong>Dinis Félix</strong><br><a href="${SITE_URL}" style="color:#2348e6">dinis-felix.pt</a>`,
        ),
      `${automatic} <a href="mailto:${contactEmail}" style="color:#2348e6">${contactEmail}</a>. ${ignore}`,
    ),
  }
}

/** The visitor's message, delivered to the site owner. */
export function notificationEmail({ name, email, message, locale }: ContactMessage): EmailContent {
  return {
    subject: `Novo contacto do portefólio: ${name}`,
    text: `Nome: ${name}\nEmail: ${email}\nIdioma: ${locale}\n\n${message}`,
    html: layout(
      'pt',
      'Novo contacto',
      paragraph(
        `<strong>${escapeHtml(name)}</strong><br><a href="mailto:${escapeHtml(encodeURI(email))}" style="color:#2348e6">${escapeHtml(email)}</a>`,
      ) + paragraph(escapeHtml(message).replace(/\n/g, '<br>')),
      'Responde a este email para falares diretamente com a pessoa.',
    ),
  }
}
