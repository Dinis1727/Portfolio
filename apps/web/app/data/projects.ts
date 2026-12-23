export type Locale = 'pt' | 'en'
type Localized = Record<Locale, string>

export interface StaticProject {
  id: string
  title: string
  category: Localized
  description: Localized
  challenge: Localized
  contribution: Localized
  result: Localized
  tags: string[]
  demoUrl?: string
  visual: 'oxala' | 'masterfork' | 'ifprotec'
}

// Sources: the original portfolio, its CV, adjacent project READMEs,
// and Ifprotec Android/iOS source and commits authored by Dinis.
// Outcomes describe implemented features; no commercial metrics are assumed.
export const staticProjects: StaticProject[] = [
  {
    id: 'oxala-menu',
    title: 'Oxalá',
    category: { pt: 'Restauração · Menu digital para tablet', en: 'Hospitality · Digital menu for tablets' },
    description: {
      pt: 'A experiência à mesa começa no ecrã.',
      en: 'The dining experience starts on screen.',
    },
    challenge: {
      pt: 'Apresentar a ementa e a carta de vinhos do Restaurante Oxalá, em Ovar, em tablets usados à mesa, com navegação simples e conteúdos fáceis de atualizar.',
      en: 'Present the food and wine menus of Restaurante Oxalá in Ovar on tablets used at the table, with simple navigation and content that is easy to update.',
    },
    contribution: {
      pt: 'Desenvolvi a interface responsiva e a navegação por categorias, com componentes reutilizáveis e conteúdos geridos em Sanity.',
      en: 'I developed the responsive interface and category navigation, using reusable components and content managed in Sanity.',
    },
    result: {
      pt: 'Menu digital e carta de vinhos em português, inglês, francês e espanhol, com gestão centralizada dos conteúdos.',
      en: 'A digital food and wine menu in Portuguese, English, French and Spanish, with centrally managed content.',
    },
    tags: ['Next.js', 'React', 'TypeScript', 'Sanity CMS', 'Tailwind CSS'],
    demoUrl: 'https://github.com/Dinis1727/Oxala',
    visual: 'oxala',
  },
  {
    id: 'masterfork',
    title: 'Masterfork',
    category: { pt: 'Website · Plataforma web', en: 'Website · Web platform' },
    description: {
      pt: 'Uma marca, várias formas de chegar às pessoas.',
      en: 'One brand. More ways to connect with people.',
    },
    challenge: {
      pt: 'Renovar a presença digital da Masterfork e dar espaço aos serviços, à formação e à marca de cerveja artesanal Masterbeer.',
      en: 'Renew Masterfork’s digital presence and bring together its services, training and Masterbeer craft beer brand.',
    },
    contribution: {
      pt: 'Desenvolvi o website responsivo, com componentes de interface reutilizáveis e integração de dados do backend para facilitar a manutenção.',
      en: 'I developed the responsive website with reusable interface components and backend data integration to make maintenance easier.',
    },
    result: {
      pt: 'Uma plataforma que reúne serviços, catálogo Masterbeer, inscrições em formação e fluxos de autenticação e pedidos.',
      en: 'A platform bringing together services, the Masterbeer catalogue, training registration, authentication and order flows.',
    },
    tags: ['Next.js', 'React', 'Node.js', 'Express', 'PostgreSQL', 'JWT'],
    demoUrl: 'https://github.com/Dinis1727/Masterfork',
    visual: 'masterfork',
  },
  {
    id: 'ifprotec',
    title: 'Ifprotec Mobile',
    category: { pt: 'Aplicação móvel · Android & iOS', en: 'Mobile application · Android & iOS' },
    description: {
      pt: 'A operação acompanha quem está no terreno.',
      en: 'Keeping operations close to the people in the field.',
    },
    challenge: {
      pt: 'Levar os processos da plataforma Ifprotec para o telemóvel, com acesso a reservas, planeamento e informação operacional.',
      en: 'Bring the Ifprotec platform’s processes to mobile, with access to bookings, planning and operational information.',
    },
    contribution: {
      pt: 'Desenvolvi funcionalidades em Kotlin e Swift para reservas, recursos, planeamento diário e formulários. Também desenvolvi e integrei endpoints REST em C#, com persistência em SQL Server.',
      en: 'I developed Kotlin and Swift features for bookings, resources, daily planning and forms. I also developed and integrated C# REST endpoints with SQL Server persistence.',
    },
    result: {
      pt: 'Aplicações nativas para Android e iOS, com reservas, escalas, formulários e relógio de ponto integrados na plataforma Ifprotec.',
      en: 'Native Android and iOS applications with bookings, rosters, forms and time tracking integrated with the Ifprotec platform.',
    },
    tags: ['Kotlin', 'Swift', 'C#', 'SQL Server', 'REST APIs', 'Firebase'],
    visual: 'ifprotec',
  },
]
