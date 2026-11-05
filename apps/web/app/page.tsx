'use client'

import Image from './components/PortfolioImage'
import Toolbox from './components/Toolbox'
import TypewriterRole from './components/TypewriterRole'
import SocialRail from './components/SocialRail'
import BackToTop from './components/BackToTop'
import ScrollProgress from './components/ScrollProgress'
import { ArrowDown, ArrowDownLeft, ArrowUpRight, Download } from 'lucide-react'
import ProjectCard from './components/ProjectCard'
import Contact from './components/Contact'
import { usePreferences } from './components/Preferences'
import { staticProjects } from './data/projects'
import { cvUrl } from './data/site'
import styles from './page.module.css'

export default function Home() {
  const { locale } = usePreferences()
  const pt = locale === 'pt'

  return (
    <>
      <BackToTop />
      <ScrollProgress />
      <section
        id="home"
        className={`${styles.hero} ${styles.container}`}
        aria-labelledby="hero-title"
        tabIndex={-1}
      >
        <SocialRail />
        <div className={styles.heroTopline}>
          <span>
            <i />
            {pt ? 'CÓDIGO, DESIGN & UM POUCO DE MIM' : 'CODE, DESIGN & A LITTLE ABOUT ME'}
          </span>
          <span>PORTUGAL / FULL STACK DEVELOPER</span>
        </div>
        <h1 id="hero-title" className={styles.heroTitle}>
          <span>Dinis</span>{' '}
          <span>
            Félix<span className={styles.nameDot}>.</span>
          </span>
          <span className={styles.titleAsterisk} aria-hidden="true">
            ✳
          </span>
        </h1>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <TypewriterRole key={locale} />
            <p className={styles.heroLead}>
              {pt ? 'Código sólido.' : 'Solid code.'}
              <br />
              <em>{pt ? 'Experiências com intenção.' : 'Thoughtful experiences.'}</em>
            </p>
            <p className={styles.heroDescription}>
              {pt
                ? 'Sou um developer full stack. Construo interfaces intuitivas e sistemas fiáveis, com atenção a quem os utiliza.'
                : 'I’m a full stack developer. I build intuitive interfaces and reliable systems, with care for the people using them.'}
            </p>
            <div className={styles.heroActions}>
              <a href="#projects" className={styles.primaryButton}>
                {pt ? 'Explorar projetos' : 'Explore my work'}
                <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a href="#contact" className={styles.textLink}>
                {pt ? 'Vamos conversar' : 'Let’s talk'}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className={styles.portraitComposition}>
            <div className={styles.portraitFrame}>
              <span className={styles.portraitLabel} aria-hidden="true">
                {pt ? 'O LADO HUMANO DO CÓDIGO.' : 'THE HUMAN SIDE OF CODE.'}
              </span>
              <Image
                src="/images/dinis-felix.webp"
                alt={pt ? 'Retrato de Dinis Félix' : 'Portrait of Dinis Félix'}
                width={960}
                height={960}
                priority
                sizes="(max-width: 400px) 260px, (max-width: 760px) 390px, (max-width: 1100px) 330px, 400px"
                className={styles.portraitImage}
              />
              <span className={styles.portraitCross} aria-hidden="true">
                +
              </span>
            </div>
            <a
              href="#projects"
              className={styles.orbitLink}
              aria-label={pt ? 'Descobrir os projetos selecionados' : 'Discover selected projects'}
            >
              <svg className={styles.orbitText} viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <path id="orbit-path" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
                </defs>
                <text>
                  <textPath href="#orbit-path" textLength="267">
                    {pt
                      ? 'IDEIAS EM CÓDIGO · CÓDIGO EM EXPERIÊNCIAS · '
                      : 'IDEAS INTO CODE · CODE INTO EXPERIENCES · '}
                  </textPath>
                </text>
              </svg>
              <ArrowDownLeft size={37} strokeWidth={1.4} aria-hidden="true" />
            </a>
            <div className={styles.portraitCaption}>
              <span>DINIS FÉLIX</span>
              <span>
                {pt ? 'Entre a lógica e a criatividade.' : 'Between logic and creativity.'}
              </span>
            </div>
          </div>
        </div>
        <div className={styles.heroBottom}>
          <a href="#projects">
            <ArrowDown size={15} aria-hidden="true" />
            {pt ? 'CONTINUA A EXPLORAR' : 'KEEP EXPLORING'}
          </a>
          <span>
            FRONTEND <i>↔</i> BACKEND
          </span>
        </div>
      </section>

      <section
        id="projects"
        className={`${styles.work} ${styles.container}`}
        aria-labelledby="work-title"
        tabIndex={-1}
      >
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.eyebrow}>
              01 / {pt ? 'DO CÓDIGO PARA O MUNDO' : 'FROM CODE TO THE WORLD'}
            </p>
            <h2 id="work-title">
              {pt ? 'Trabalho' : 'Selected'}
              <br />
              <em>{pt ? 'selecionado' : 'work'}</em>
              <sup>({String(staticProjects.length).padStart(2, '0')})</sup>
            </h2>
          </div>
          <p className={styles.sectionIntro}>
            {pt
              ? 'Cada projeto é uma forma diferente de ligar tecnologia, identidade e pessoas.'
              : 'Every project is a different way to connect technology, identity and people.'}
            <span>
              {pt
                ? 'Uma seleção do que tenho construído.'
                : 'A selection of what I’ve been building.'}
            </span>
          </p>
        </div>
        <div className={styles.projectStack}>
          {staticProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
        <a
          className={styles.moreWork}
          href="https://github.com/Dinis1727"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{pt ? 'Há mais código por aqui.' : 'There’s more code over here.'}</span>
          <span>
            {pt ? 'Explorar GitHub' : 'Explore GitHub'}
            <ArrowUpRight size={20} aria-hidden="true" />
          </span>
        </a>
      </section>

      <section
        id="about"
        className={`${styles.about} ${styles.container}`}
        aria-labelledby="about-title"
        tabIndex={-1}
      >
        <div id="about-lead" className={styles.aboutIntro}>
          <p className={styles.eyebrow}>02 / {pt ? 'POR TRÁS DO ECRÃ' : 'BEHIND THE SCREEN'}</p>
          <div>
            <h2 id="about-title">
              {pt ? 'Penso na experiência.' : 'I think about the experience.'}
              <br />
              <em>{pt ? 'Construo a estrutura.' : 'I build the structure.'}</em>
            </h2>
            <div className={styles.aboutBody}>
              <p>
                {pt
                  ? 'Gosto de perceber como as coisas funcionam. E de as fazer funcionar melhor. Trabalho entre o frontend e o backend, a transformar ideias em aplicações web completas.'
                  : 'I like understanding how things work. And making them work better. I work between frontend and backend, turning ideas into complete web applications.'}
              </p>
              <p>
                {pt
                  ? 'O meu foco está em interfaces claras, arquitetura cuidada e código que se consegue manter. A tecnologia faz sentido quando responde a uma necessidade real.'
                  : 'My focus is on clear interfaces, thoughtful architecture and maintainable code. Technology makes sense when it meets a real need.'}
              </p>
            </div>
          </div>
        </div>
        <div className={styles.background}>
          <div className={styles.backgroundNote}>
            <span className={styles.noteSymbol} aria-hidden="true">
              ↗
            </span>
            <p>
              {pt ? 'Curioso por natureza.' : 'Curious by nature.'}
              <br />
              <em>{pt ? 'Developer por escolha.' : 'Developer by choice.'}</em>
            </p>
          </div>
          <div className={styles.backgroundDetails}>
            <div>
              <span className={styles.smallLabel}>{pt ? 'FORMAÇÃO' : 'EDUCATION'}</span>
              <h3>{pt ? 'Engenharia Informática' : 'Computer Engineering'}</h3>
              <p>Instituto Superior de Engenharia do Porto - ISEP · 2023–2026</p>
            </div>
            <div>
              <span className={styles.smallLabel}>{pt ? 'EXPERIÊNCIA' : 'EXPERIENCE'}</span>
              <div className={styles.experienceEntry}>
                <h3>Ifthen Software</h3>
                <p>
                  {pt
                    ? 'Estágio em desenvolvimento de software · fev.–jun. 2026'
                    : 'Software development internship · Feb–Jun 2026'}
                </p>
                <p>
                  {pt
                    ? 'Desenvolvimento de aplicações Android e iOS em Kotlin e Swift, e integração de APIs REST em C# com SQL Server para a plataforma Ifprotec.'
                    : 'Android and iOS development with Kotlin and Swift, and C# REST API integration with SQL Server for the Ifprotec platform.'}
                </p>
              </div>
              <div className={styles.experienceEntry}>
                <h3>{pt ? 'Projetos por iniciativa própria' : 'Self-initiated projects'}</h3>
                <p>{pt ? 'Desenvolvimento web full stack' : 'Full stack web development'}</p>
                <p>
                  {pt
                    ? 'Conceção e desenvolvimento de projetos como o menu digital do Oxalá e a plataforma Masterfork, com interfaces responsivas, integração de APIs, bases de dados e gestão de conteúdos.'
                    : 'Design and development of projects such as the Oxalá digital menu and the Masterfork platform, with responsive interfaces, API integration, databases and content management.'}
                </p>
              </div>
            </div>
            <a href={cvUrl} target="_blank" rel="noopener noreferrer" className={styles.textLink}>
              {pt ? 'Conhecer o meu percurso' : 'Explore my background'}
              <Download size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <Toolbox />
      </section>
      <Contact />
    </>
  )
}
