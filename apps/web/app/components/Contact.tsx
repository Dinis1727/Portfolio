'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Github, Instagram, Linkedin, Send } from 'lucide-react'
import { usePreferences } from './Preferences'
import { contactEmail, cvUrl, socialLinks, contactFormEndpoint } from '../data/site'
import styles from '../page.module.css'

const socialIcons = { GitHub: Github, LinkedIn: Linkedin, Instagram }

export default function Contact() {
  const { locale } = usePreferences()
  const pt = locale === 'pt'
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'manual'>('idle')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error' | 'limited'>('idle')
  const sending = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const manualEmail = useRef<HTMLInputElement>(null)

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (copyState === 'manual') {
      manualEmail.current?.focus()
      manualEmail.current?.select()
    }
  }, [copyState])

  async function copyEmail() {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(contactEmail)
      setCopyState('copied')
      timer.current = setTimeout(() => setCopyState('idle'), 3000)
    } catch {
      setCopyState('manual')
    }
  }

  async function sendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    for (const field of ['name', 'email', 'message']) {
      data.set(field, String(data.get(field) || '').trim())
    }
    sending.current = true
    setStatus('sending')
    try {
      if (!/^https:\/\/formspree\.io\/f\/[a-z0-9]+\/?$/i.test(contactFormEndpoint)) {
        throw new Error('Invalid Formspree endpoint')
      }
      const response = await fetch(contactFormEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
        redirect: 'error',
        signal: AbortSignal.timeout(12000),
      })
      if (response.status === 429) {
        setStatus('limited')
        return
      }
      if (!response.ok) throw new Error('Contact request failed')
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    } finally {
      sending.current = false
    }
  }

  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title" tabIndex={-1}>
      <div className={styles.container}>
        <div className={styles.contactTop}>
          <span className={styles.eyebrow}>
            03 / {pt ? 'A PRÓXIMA CONVERSA' : 'THE NEXT CONVERSATION'}
          </span>
          <ArrowUpRight size={32} aria-hidden="true" />
        </div>
        <div className={styles.contactGrid}>
          <div className={styles.contactDirect}>
            <div className={styles.contactHeading}>
              <h2 id="contact-title">
                {pt ? 'Vamos criar' : 'Let’s create'}
                <br />
                <em>{pt ? 'algo juntos.' : 'something together.'}</em>
              </h2>
              <p>
                {pt
                  ? 'Tens um projeto em mente ou uma oportunidade para partilhar? Vamos conversar.'
                  : 'Have a project in mind or an opportunity to share? Let’s talk.'}
              </p>
            </div>
            <p className={styles.contactLabel}>{pt ? 'CONTACTO DIRETO' : 'DIRECT CONTACT'}</p>
            <div className={styles.emailRow}>
              <a href={`mailto:${contactEmail}`} className={styles.emailLink}>
                {contactEmail}
                <ArrowUpRight aria-hidden="true" />
              </a>
              <div className={styles.contactActions}>
                <button type="button" className={styles.copyButton} onClick={copyEmail}>
                  <span
                    className={`${styles.copyIcon} ${copyState === 'copied' ? styles.isCopied : ''}`}
                    aria-hidden="true"
                  >
                    <Copy size={17} />
                    <Check size={18} />
                  </span>
                  <span>
                    {copyState === 'copied'
                      ? pt
                        ? 'Copiado!'
                        : 'Copied!'
                      : pt
                        ? 'Copiar email'
                        : 'Copy email'}
                  </span>
                </button>
                <a href={cvUrl} download className={styles.cvButton}>
                  <Download size={18} aria-hidden="true" />
                  {pt ? 'Descarregar CV' : 'Download CV'}
                </a>
              </div>
            </div>
            <div className={styles.copyFeedback} role="status" aria-live="polite">
              {copyState === 'copied' &&
                (pt ? 'Email copiado para a área de transferência.' : 'Email copied to clipboard.')}
              {copyState === 'manual' && (
                <>
                  <span>{pt ? 'Seleciona e copia o email:' : 'Select and copy the email:'}</span>
                  <input
                    ref={manualEmail}
                    readOnly
                    value={contactEmail}
                    aria-label={pt ? 'Email para copiar manualmente' : 'Email to copy manually'}
                    onFocus={(event) => event.target.select()}
                  />
                </>
              )}
            </div>
            <div className={styles.contactLinks}>
              <div>
                {socialLinks.map((link) => {
                  const Icon = socialIcons[link.label as keyof typeof socialIcons]
                  return (
                    <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                      <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                      {link.label}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
          <div className={styles.contactFormPanel}>
            <div className={styles.contactFormHeading}>
              <div>
                <p className={styles.contactLabel}>{pt ? 'A TUA MENSAGEM' : 'YOUR MESSAGE'}</p>
                <h3>{pt ? 'Começa por um olá.' : 'Start with a hello.'}</h3>
              </div>
            </div>
            <form
              onSubmit={sendMessage}
              className={styles.contactForm}
              action={contactFormEndpoint}
              method="POST"
              aria-busy={status === 'sending'}
            >
              <input
                type="hidden"
                name="subject"
                value={
                  pt
                    ? 'Novo contacto — Portefólio Dinis Félix'
                    : 'New contact — Dinis Félix portfolio'
                }
              />
              <div hidden aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="_gotcha"
                  type="text"
                  autoComplete="off"
                  tabIndex={-1}
                />
              </div>
              <div>
                <label htmlFor="contact-name">{pt ? 'Nome' : 'Name'}</label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  placeholder={pt ? 'O teu nome' : 'Your name'}
                  required
                  minLength={2}
                  maxLength={100}
                />
              </div>
              <div>
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder={pt ? 'O teu endereço de email' : 'Your email address'}
                  required
                  maxLength={254}
                />
              </div>
              <div className={styles.messageField}>
                <label htmlFor="contact-message">{pt ? 'Mensagem' : 'Message'}</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={4}
                  placeholder={
                    pt ? 'O que gostavas de construir?' : 'What would you like to build?'
                  }
                />
              </div>
              <button type="submit" disabled={status === 'sending'} className={styles.sendButton}>
                {status === 'sending'
                  ? pt
                    ? 'A enviar…'
                    : 'Sending…'
                  : pt
                    ? 'Enviar mensagem'
                    : 'Send message'}
                <Send size={18} aria-hidden="true" />
              </button>
              <p role="status" className={styles.formStatus}>
                {status === 'success'
                  ? pt
                    ? 'Mensagem enviada. Obrigado pelo contacto!'
                    : 'Message sent. Thanks for getting in touch!'
                  : status === 'limited'
                    ? pt
                      ? 'O envio está temporariamente indisponível. Usa o email acima.'
                      : 'Sending is temporarily unavailable. Please use the email above.'
                    : status === 'error'
                      ? pt
                        ? 'Não foi possível enviar. Tenta novamente ou usa o email acima.'
                        : 'Could not send your message. Please try again or use the email above.'
                      : ''}
              </p>
            </form>
          </div>
        </div>
        <footer className={styles.footer}>
          <a href="#home">
            Dinis Félix<span>© {new Date().getFullYear()}</span>
          </a>
          <span>{pt ? 'Feito com código e intenção.' : 'Made with code and intention.'}</span>
          <a href="#home">
            {pt ? 'Voltar ao início' : 'Back to top'}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </footer>
      </div>
    </section>
  )
}
