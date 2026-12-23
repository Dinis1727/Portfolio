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
        <div className={`${styles.tablet} ${styles.tabletLandscape}`}>
          <div className={styles.tabletScreen}>
            <Image
              src="/images/oxala-tablet-vinhos.webp"
              alt={
                pt
                  ? 'Carta de vinhos do Restaurante Oxalá num tablet, com a fotografia da garrafeira, o mapa das regiões e as garrafas'
                  : 'Restaurante Oxalá wine list on a tablet, with a photo of the cellar, the region map and the bottles'
              }
              fill
              sizes="(max-width: 760px) 74vw, (max-width: 1585px) 54vw, 820px"
            />
          </div>
        </div>
        <div className={`${styles.tablet} ${styles.tabletPortrait}`}>
          <div className={styles.tabletScreen}>
            <Image
              src="/images/oxala-tablet-ementa.webp"
              alt={
                pt
                  ? 'Ementa do Restaurante Oxalá num tablet, com a fotografia de uma mesa posta e as entradas'
                  : 'Restaurante Oxalá food menu on a tablet, with a photo of a set table and the starters'
              }
              fill
              sizes="(max-width: 760px) 36vw, (max-width: 1585px) 28vw, 420px"
            />
          </div>
        </div>
      </div>
    )

  if (project.visual === 'masterfork')
    return (
      <div className={`${styles.projectArt} ${styles.masterforkArt}`}>
        <div className={styles.siteBrowser}>
          <div className={styles.browserChrome} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className={styles.siteScreen}>
            <Image
              src="/images/masterfork-site.webp"
              alt={
                pt
                  ? 'Loja Masterbeer no site da Masterfork, com as cinco cervejas em painéis de cores diferentes'
                  : 'Masterbeer shop on the Masterfork website, with the five beers in panels of different colours'
              }
              fill
              sizes="(max-width: 760px) 84vw, (max-width: 1585px) 70vw, 1080px"
            />
          </div>
        </div>
        <div className={styles.sitePhone}>
          <Image
            src="/images/masterfork-mobile.webp"
            alt={
              pt ? 'Página inicial da Masterfork no telemóvel' : 'Masterfork home page on a phone'
            }
            fill
            sizes="(max-width: 760px) 27vw, 240px"
          />
        </div>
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
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight - top) / Math.max(1, window.innerHeight - 110)),
      )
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
