'use client'

import Image from './PortfolioImage'
import { ArrowUpRight, Plus, Smartphone } from 'lucide-react'
import { useEffect, useRef, type CSSProperties } from 'react'
import type { StaticProject } from '../data/projects'
import { usePreferences } from './Preferences'
import styles from '../page.module.css'

function ProjectVisual({ project }: { project: StaticProject }) {
  const { locale } = usePreferences()
  const pt = locale === 'pt'

  if (project.visual === 'oxala')
    return (
      <div className={`${styles.projectArt} ${styles.oxalaArt}`}>
        <span className={styles.artIndex} aria-hidden="true">
          01 / OXALÁ
        </span>
        <div className={styles.oxalaBrowser}>
          <div className={styles.browserChrome} aria-hidden="true">
            <span />
            <span />
            <span />
            <i>Oxalá · Restaurante</i>
          </div>
          <div className={styles.oxalaScreen}>
            <div className={styles.oxalaNav} aria-hidden="true">
              <b>OXALÁ</b>
              <span>EMENTA &nbsp; CARTA DE VINHOS</span>
            </div>
            <div className={styles.oxalaImage}>
              <Image
                src="/images/oxala-interior.webp"
                alt={
                  pt
                    ? 'Identidade do Restaurante Oxalá com cavalos-marinhos dourados sobre o interior do restaurante'
                    : 'Restaurante Oxalá identity with golden seahorses over its interior'
                }
                fill
                sizes="(max-width: 600px) 85vw, (max-width: 1100px) 75vw, 850px"
              />
            </div>
            <p aria-hidden="true">
              {pt ? 'Uma experiência para saborear.' : 'An experience to savour.'}
            </p>
          </div>
        </div>
        <div className={styles.menuMockup} aria-hidden="true">
          <span className={styles.phoneNotch} />
          <span className={styles.menuBrand}>OXALÁ</span>
          <span className={styles.menuCaption}>RESTAURANTE</span>
          <span className={styles.menuHeading}>À sua mesa.</span>
          <span className={styles.menuLine}>
            Ementa <ArrowUpRight size={14} />
          </span>
          <span className={styles.menuLine}>
            Carta de vinhos <ArrowUpRight size={14} />
          </span>
          <span className={styles.menuLanguages}>PT &nbsp; EN &nbsp; FR &nbsp; ES</span>
        </div>
        <span className={styles.artCaption} aria-hidden="true">
          WEB DEVELOPMENT / SANITY CMS
        </span>
      </div>
    )

  if (project.visual === 'masterfork')
    return (
      <div className={`${styles.projectArt} ${styles.masterforkArt}`}>
        <span className={styles.artIndex} aria-hidden="true">
          02 / MASTERFORK
        </span>
        <div className={styles.masterforkBrowser}>
          <div className={styles.browserChrome} aria-hidden="true">
            <span />
            <span />
            <span />
            <i>Masterfork · Masterbeer</i>
          </div>
          <div className={styles.masterforkNav} aria-hidden="true">
            <b>
              masterfork<span>®</span>
            </b>
            <span>SERVIÇOS &nbsp; FORMAÇÃO &nbsp; MASTERBEER</span>
          </div>
          <div className={styles.masterforkImage}>
            <Image
              src="/images/masterfork-brand.webp"
              alt={
                pt
                  ? 'Imagem original da Masterbeer com as cervejas Ruiva, Loira e Preta e a identidade Masterfork'
                  : 'Original Masterbeer image featuring Ruiva, Loira and Preta beers with the Masterfork identity'
              }
              fill
              sizes="(max-width: 600px) 90vw, (max-width: 1100px) 75vw, 850px"
            />
          </div>
        </div>
        <div className={styles.beerPhoto}>
          <Image
            src="/images/masterbeer-loira.webp"
            alt={
              pt
                ? 'Duas garrafas de Masterbeer num brinde'
                : 'Two Masterbeer bottles raised in a toast'
            }
            fill
            sizes="(max-width: 600px) 30vw, 240px"
          />
        </div>
        <span className={styles.artCaption} aria-hidden="true">
          FULL STACK / NEXT.JS + NODE.JS
        </span>
      </div>
    )

  return (
    <div className={`${styles.projectArt} ${styles.ifprotecArt}`}>
      <Image
        src="/images/ifprotec-cover.webp"
        alt={
          pt
            ? 'Capa ilustrativa de Ifprotec Mobile, com dois telemóveis a apresentar o início de sessão e os módulos da aplicação'
            : 'Illustrative Ifprotec Mobile cover, with two phones showing the login screen and application modules'
        }
        fill
        sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1585px) 91vw, 1440px"
        className={styles.ifprotecCover}
      />
    </div>
  )
}

export default function ProjectCard({ project, index }: { project: StaticProject; index: number }) {
  const { locale } = usePreferences()
  const pt = locale === 'pt'
  const card = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = card.current
    if (!element) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const update = () => {
      frame = 0
      if (motion.matches) {
        element.style.removeProperty('--card-scale')
        return
      }

      const top = element.getBoundingClientRect().top
      const progress = Math.min(1, Math.max(0, (window.innerHeight - top) / Math.max(1, window.innerHeight - 110)))
      element.style.setProperty('--card-scale', String(0.92 + progress * 0.08))
    }

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    motion.addEventListener('change', scheduleUpdate)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      motion.removeEventListener('change', scheduleUpdate)
      element.style.removeProperty('--card-scale')
    }
  }, [])

  return (
    <article
      ref={card}
      id={project.id}
      className={styles.projectCard}
      style={{ '--card-index': index } as CSSProperties}
      aria-labelledby={`${project.id}-title`}
    >
      <div className={styles.projectTopline}>
        <span>0{index + 1}</span>
        <span>{project.category[locale]}</span>
        <span>{pt ? 'Projeto selecionado' : 'Selected project'}</span>
      </div>
      <ProjectVisual project={project} />
      <div className={styles.projectInfo}>
        <div>
          <h3 id={`${project.id}-title`}>{project.title}</h3>
          <p>{project.description[locale]}</p>
        </div>
        {project.demoUrl ? (
          <a
            className={styles.projectSource}
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${pt ? 'Ver código de' : 'View code for'} ${project.title} (GitHub)`}
          >
            <span>GitHub</span>
            <ArrowUpRight size={22} aria-hidden="true" />
          </a>
        ) : (
          <span className={styles.projectPlatform}>
            <Smartphone size={18} aria-hidden="true" />
            <span>Android & iOS</span>
          </span>
        )}
      </div>
      <details className={styles.projectDetails}>
        <summary>
          <span>{pt ? 'Por dentro do projeto' : 'Inside the project'}</span>
          <span className={styles.detailHint}>
            {pt ? 'Contexto, contributo e tecnologias' : 'Context, contribution & technologies'}
          </span>
          <Plus size={19} aria-hidden="true" />
        </summary>
        <div className={styles.caseStudy}>
          <div>
            <h4>{pt ? 'O desafio' : 'The challenge'}</h4>
            <p>{project.challenge[locale]}</p>
          </div>
          <div>
            <h4>{pt ? 'O meu contributo' : 'My contribution'}</h4>
            <p>{project.contribution[locale]}</p>
          </div>
          <div>
            <h4>{pt ? 'O resultado' : 'The result'}</h4>
            <p>{project.result[locale]}</p>
          </div>
          <ul className={styles.projectTags} aria-label={pt ? 'Tecnologias' : 'Technologies'}>
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </details>
    </article>
  )
}
