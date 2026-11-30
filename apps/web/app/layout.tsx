import './globals.css'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Navbar from './components/Navbar'
import { PreferencesProvider } from './components/Preferences'

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://dinis-felix.pt'),
  title: 'Dinis Félix - Full Stack Developer',
  description:
    'Código sólido. Experiências com intenção. Conhece os projetos de Dinis Félix, developer full stack focado em interfaces intuitivas e sistemas fiáveis.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    alternateLocale: 'en_GB',
    url: '/',
    siteName: 'Dinis Félix',
    title: 'Dinis Félix - Full Stack Developer',
    description: 'Entre o código e a experiência. Projetos, percurso e contacto.',
    images: [
      {
        url: '/images/og-portfolio.png',
        width: 1200,
        height: 630,
        alt: 'Dinis Félix - código sólido, experiências com intenção.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dinis Félix - Full Stack Developer',
    images: ['/images/og-portfolio.png'],
  },
  // The file-based icon.svg follows the browser/system preference independently
  // of the site's own theme. Keep the existing touch icon and legacy URL.
  icons: { shortcut: '/icon.svg?v=6', apple: '/icon.ico?v=5' },
}

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Dinis Félix',
  url: 'https://dinis-felix.pt',
  jobTitle: 'Full Stack Developer',
  image: 'https://dinis-felix.pt/images/dinis-felix.webp',
  sameAs: [
    'https://github.com/Dinis1727',
    'https://www.linkedin.com/in/dinis-f%C3%A9lix-4baa2030a/',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT" data-theme="light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.getItem('portfolio:theme')==='dark'?'dark':'light'}catch(e){}",
          }}
        />
      </head>
      <body className={`${inter.variable} ${inter.className}`}>
        <PreferencesProvider>
          <a className="skip-link" href="#main-content">
            <span lang="pt">Saltar para o conteúdo</span>
            <span lang="en">Skip to content</span>
          </a>
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
        </PreferencesProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </body>
    </html>
  )
}
