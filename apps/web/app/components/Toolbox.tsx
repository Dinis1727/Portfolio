'use client'

import Image from 'next/image'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { skills, skillIcons, skillIconsDark } from '../data/site'
import { usePreferences } from './Preferences'
import type { ToolboxScene } from './toolbox-scene'
import styles from './Toolbox.module.css'

export default function Toolbox() {
  const { locale, theme } = usePreferences()
  const pt = locale === 'pt'
  const [category, setCategory] = useState(0)
  const [highlight, setHighlight] = useState<string | null>(null)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [mode, setMode] = useState<'loading' | 'ready' | 'fallback'>('loading')
  const [readyIcons, setReadyIcons] = useState<string[]>([])
  const viewport = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const scene = useRef<ToolboxScene | null>(null)
  const current = useRef({ category, theme, paused, reduced, highlight })
  current.current = { category, theme, paused, reduced, highlight }

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(preference.matches)
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const element = viewport.current
    const surface = canvas.current
    if (!element || !surface) return
    let disposed = false
    let started = false
    let visible = false
    const visibility = () => scene.current?.setVisible(visible && !document.hidden)
    const load = async () => {
      if (started) return
      started = true
      try {
        const { createToolboxScene } = await import('./toolbox-scene')
        if (disposed) return
        const state = current.current
        scene.current = createToolboxScene(surface, element, {
          items: skills[state.category].items,
          icons: skillIcons,
          dark: state.theme === 'dark',
          motion: !state.paused && !state.reduced,
          onItemReady: (name) => {
            if (!disposed) {
              setReadyIcons((ready) => (ready.includes(name) ? ready : [...ready, name]))
            }
          },
          onError: () => {
            if (!disposed) setMode('fallback')
          },
        })
        scene.current.setHighlight(state.highlight)
        visibility()
        setMode('ready')
      } catch {
        if (!disposed) setMode('fallback')
      }
    }
    const preload = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void load()
          preload.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      visibility()
    })
    preload.observe(element)
    observer.observe(element)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      disposed = true
      preload.disconnect()
      observer.disconnect()
      document.removeEventListener('visibilitychange', visibility)
      scene.current?.dispose()
      scene.current = null
    }
  }, [])

  useEffect(() => {
    scene.current?.setItems(skills[category].items)
  }, [category])
  useEffect(() => {
    scene.current?.setDark(theme === 'dark')
  }, [theme])
  useEffect(() => {
    scene.current?.setMotion(!paused && !reduced)
  }, [paused, reduced])
  useEffect(() => {
    scene.current?.setHighlight(highlight)
  }, [highlight])
  useEffect(() => {
    if (mode === 'fallback') {
      scene.current?.dispose()
      scene.current = null
    }
  }, [mode])

  const label = (name: string) =>
    name === 'Data' ? (pt ? 'Dados & conteúdo' : 'Data & content') : name
  const group = skills[category]

  return (
    <section id="stack" className={styles.toolbox} aria-labelledby="toolbox-title">
      <div className={styles.heading}>
        <h3 id="toolbox-title">
          {pt ? 'As ferramentas mudam.' : 'The tools change.'}
          <br />
          <em>{pt ? 'A atenção ao detalhe fica.' : 'The care stays.'}</em>
        </h3>
        <span>{pt ? 'A MINHA CAIXA DE FERRAMENTAS' : 'MY TOOLBOX'}</span>
      </div>

      <div className={styles.layout}>
        <div
          className={styles.categories}
          role="group"
          aria-label={pt ? 'Áreas de trabalho' : 'Areas of work'}
        >
          {skills.map((item, index) => (
            <button
              type="button"
              key={item.label}
              aria-pressed={category === index}
              aria-controls="toolbox-display"
              onClick={() => {
                setCategory(index)
                setHighlight(null)
              }}
              className={styles.category}
            >
              <span className={styles.number}>0{index + 1}</span>
              <span className={styles.categoryCopy}>
                <span className={styles.categoryName}>{label(item.label)}</span>
                <span className={styles.summary}>{item.items.join(' · ')}</span>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </button>
          ))}
        </div>

        <div
          id="toolbox-display"
          className={styles.display}
          data-mode={mode}
          data-count={group.items.length}
        >
          <div className={styles.toolbar}>
            <span className={styles.sceneLabel}>
              <span className={styles.dot} />
              {label(group.label)}
            </span>
            {mode === 'ready' && !reduced && (
              <button
                type="button"
                className={styles.pause}
                onClick={() => setPaused(!paused)}
                aria-label={
                  paused
                    ? pt
                      ? 'Retomar animação 3D'
                      : 'Resume 3D animation'
                    : pt
                      ? 'Pausar animação 3D'
                      : 'Pause 3D animation'
                }
                aria-pressed={paused}
              >
                {paused ? (
                  <Play size={13} aria-hidden="true" />
                ) : (
                  <Pause size={13} aria-hidden="true" />
                )}
                {paused ? (pt ? 'Retomar' : 'Resume') : pt ? 'Pausar' : 'Pause'}
              </button>
            )}
          </div>
          <div ref={viewport} className={styles.viewport}>
            <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
            <ul
              className={styles.tokens}
              data-count={group.items.length}
              aria-label={label(group.label)}
            >
              {group.items.map((name) => (
                <li key={name} data-ready={readyIcons.includes(name)}>
                  <button
                    type="button"
                    className={styles.token}
                    aria-pressed={highlight === name}
                    onPointerEnter={(event) => {
                      if (event.pointerType === 'mouse') setHighlight(name)
                    }}
                    onFocus={() => setHighlight(name)}
                    onClick={() => setHighlight(name)}
                  >
                    <span className={styles.fallback} aria-hidden="true">
                      <Image
                        src={(theme === 'dark' && skillIconsDark[name]) || skillIcons[name]}
                        alt=""
                        width={100}
                        height={100}
                        unoptimized
                      />
                    </span>
                    <span className={styles.tokenName}>{name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.caption}>
            <span>
              {mode === 'ready'
                ? pt
                  ? 'EXPLORA AS FERRAMENTAS'
                  : 'EXPLORE THE TOOLS'
                : pt
                  ? 'TECNOLOGIA COM INTENÇÃO'
                  : 'TECHNOLOGY WITH INTENT'}
            </span>
            <span>
              {mode === 'ready'
                ? reduced || paused
                  ? pt
                    ? 'Vista estática'
                    : 'Static view'
                  : pt
                    ? 'Move o cursor ou toca num ícone'
                    : 'Move your cursor or tap an icon'
                : pt
                  ? 'Seleciona uma área'
                  : 'Choose an area'}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
