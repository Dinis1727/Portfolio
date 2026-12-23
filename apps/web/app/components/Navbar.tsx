'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { usePreferences } from './Preferences'
import { cvUrl } from '../data/site'
import styles from '../page.module.css'

export default function Navbar() {
  const { locale, theme, setLocale, toggleTheme } = usePreferences()
  const [open, setOpen] = useState(false)
  const [scroll, setScroll] = useState({ scrolled: false, hidden: false })
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const pt = locale === 'pt'
  const links = [
    { href: '#projects', label: pt ? 'Projetos' : 'Work' },
    { href: '#about', label: pt ? 'Sobre mim' : 'About' },
    { href: '#contact', label: pt ? 'Contacto' : 'Contact' },
  ]

  // Sem fundo e por cima do conteúdo: recolhe ao descer e volta ao subir.
  useEffect(() => {
    let last = window.scrollY
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const moved = Math.abs(y - last) > 6
      const down = y > last
      setScroll((value) => {
        const scrolled = y > 24
        const hidden = y < 140 ? false : moved ? down : value.hidden
        return scrolled === value.scrolled && hidden === value.hidden ? value : { scrolled, hidden }
      })
      if (moved) last = y
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 760) setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header
      className={styles.header}
      ref={header}
      data-scrolled={scroll.scrolled}
      data-hidden={scroll.hidden && !open}
      data-open={open}
    >
      <div className={styles.headerInner}>
        <a
          href="#home"
          className={styles.wordmark}
          aria-label={pt ? 'Dinis Félix - início' : 'Dinis Félix - home'}
        >
          <Image
            src="/logo.png"
            alt=""
            width={72}
            height={72}
            priority
            unoptimized
            className={styles.headerLogo}
          />
        </a>
        <nav
          className={styles.desktopNav}
          aria-label={pt ? 'Navegação principal' : 'Main navigation'}
        >
          {links.map((link, index) => (
            <a key={link.href} href={link.href}>
              <span>0{index + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>
        <div className={styles.headerControls}>
          <div
            className={styles.languageSwitch}
            role="group"
            aria-label={pt ? 'Idioma' : 'Language'}
          >
            <button
              type="button"
              lang="pt"
              aria-pressed={locale === 'pt'}
              onClick={() => setLocale('pt')}
            >
              PT
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              lang="en"
              aria-pressed={locale === 'en'}
              onClick={() => setLocale('en')}
            >
              EN
            </button>
          </div>
          <button
            type="button"
            className={styles.themeToggle}
            onClick={toggleTheme}
            aria-label={
              pt
                ? `Ativar tema ${theme === 'light' ? 'escuro' : 'claro'}`
                : `Switch to ${theme === 'light' ? 'dark' : 'light'} theme`
            }
          >
            {theme === 'light' ? (
              <Moon size={17} aria-hidden="true" />
            ) : (
              <Sun size={17} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            ref={toggle}
            className={`${styles.menuToggle} ${open ? styles.menuOpen : ''}`}
            aria-label={
              pt ? (open ? 'Fechar menu' : 'Abrir menu') : open ? 'Close menu' : 'Open menu'
            }
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <nav
        id="mobile-menu"
        className={styles.mobileNav}
        hidden={!open}
        aria-label={pt ? 'Navegação móvel' : 'Mobile navigation'}
      >
        {links.map((link, index) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            <span>0{index + 1}</span>
            {link.label}
            <ArrowUpRight size={26} aria-hidden="true" />
          </a>
        ))}
        <a href="#stack" onClick={() => setOpen(false)}>
          {pt ? 'Competências' : 'Skills'}
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>
        <a href={cvUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          {pt ? 'Descarregar CV' : 'Download CV'}
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}
