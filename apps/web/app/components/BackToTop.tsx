'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { usePreferences } from './Preferences'
import styles from '../page.module.css'

export default function BackToTop() {
  const { locale } = usePreferences()
  const [visible, setVisible] = useState(false)
  const label = locale === 'pt' ? 'Voltar ao topo' : 'Back to top'

  useEffect(() => {
    let frame = 0
    const update = () => {
      setVisible(window.scrollY > 320)
      frame = 0
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  function scrollToTop() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
    document
      .querySelector<HTMLAnchorElement>('header a[href="#home"]')
      ?.focus({ preventScroll: true })
  }

  if (!visible) return null

  return (
    <button
      type="button"
      className={styles.backToTop}
      onClick={scrollToTop}
      aria-label={label}
      title={label}
    >
      <ArrowUp size={22} strokeWidth={1.6} aria-hidden="true" />
    </button>
  )
}
