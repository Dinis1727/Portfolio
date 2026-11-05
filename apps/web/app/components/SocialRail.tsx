'use client'

import { Github, Instagram, Linkedin } from 'lucide-react'
import { usePreferences } from './Preferences'
import { socialLinks } from '../data/site'
import styles from '../page.module.css'

const icons = { GitHub: Github, LinkedIn: Linkedin, Instagram }

export default function SocialRail() {
  const { locale } = usePreferences()
  return (
    <aside
      className={styles.socialRail}
      aria-label={locale === 'pt' ? 'Redes sociais' : 'Social links'}
    >
      <span className={styles.socialRailLine} aria-hidden="true" />
      <div className={styles.socialRailLinks}>
        {socialLinks.map((link) => {
          const Icon = icons[link.label as keyof typeof icons]
          return (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
            >
              <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
            </a>
          )
        })}
      </div>
      <span className={styles.socialRailLabel}>{locale === 'pt' ? 'SEGUE-ME' : 'FOLLOW ME'}</span>
    </aside>
  )
}
