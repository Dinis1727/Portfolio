'use client'

import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { usePreferences } from './Preferences'
import styles from '../page.module.css'

const roles = {
  pt: ['Desenvolvedor Full Stack', 'Desenvolvimento Web Moderno', 'Soluções Inovadoras'],
  en: ['Full Stack Developer', 'Modern Web Development', 'Innovative Solutions'],
} as const

export default function TypewriterRole() {
  const { locale } = usePreferences()
  const words = roles[locale]
  const [frame, setFrame] = useState({ index: 0, count: 0, deleting: false })
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(true)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(preference.matches)
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (paused || reducedMotion) return
    const word = words[frame.index]
    const atEnd = frame.count === word.length
    const atStart = frame.count === 0
    const delay = !frame.deleting && atEnd ? 1600 : atStart ? 400 : frame.deleting ? 45 : 85
    const timer = window.setTimeout(() => {
      if (!frame.deleting && atEnd) {
        setFrame({ ...frame, deleting: true })
      } else if (frame.deleting && atStart) {
        setFrame({ index: (frame.index + 1) % words.length, count: 0, deleting: false })
      } else {
        setFrame({ ...frame, count: frame.count + (frame.deleting ? -1 : 1) })
      }
    }, delay)
    return () => window.clearTimeout(timer)
  }, [frame, paused, reducedMotion, words])

  return (
    <div className={styles.typewriterRow} data-paused={paused || reducedMotion}>
      <p className={styles.typewriterRole}>
        <span className="sr-only">{words[0]}</span>
        <span aria-hidden="true">
          <span data-typewriter-text>
            {reducedMotion ? words[0] : words[frame.index].slice(0, frame.count)}
          </span>
          {!reducedMotion && <span className={styles.typingCaret}>|</span>}
        </span>
      </p>
      {!reducedMotion && (
        <button
          type="button"
          className={styles.typingToggle}
          onClick={() => setPaused((value) => !value)}
          aria-label={
            locale === 'pt'
              ? paused
                ? 'Retomar animação do texto'
                : 'Pausar animação do texto'
              : paused
                ? 'Resume text animation'
                : 'Pause text animation'
          }
        >
          {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
        </button>
      )}
    </div>
  )
}
