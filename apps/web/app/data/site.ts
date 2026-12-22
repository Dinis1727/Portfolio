export const contactEmail = 'dinisdev1@gmail.com'
export const contactPhone = '+351 918 544 992'
export const cvUrl = '/Dinis-Felix-CV.pdf'
// The static export has no server to call Resend, so it keeps using Formspree.
export const contactFormEndpoint =
  process.env.NEXT_PUBLIC_STATIC_EXPORT === '1'
    ? (process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || 'https://formspree.io/f/xaeepgya').trim()
    : '/api/contact'

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/Dinis1727' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dinis-f%C3%A9lix-4baa2030a/' },
  { label: 'Instagram', href: 'https://instagram.com/dinis.19_' },
]

export const skills = [
  {
    label: 'Frontend',
    items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Kotlin', 'Swift'],
  },
  { label: 'Backend', items: ['Node.js', 'NestJS', 'C#', 'Java'] },
  {
    label: 'Data',
    items: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Prisma', 'Sanity CMS'],
  },
  { label: 'Workflow', items: ['Git', 'Docker', 'AWS', 'Azure'] },
]

export const skillIcons: Record<string, string> = {
  TypeScript: '/tools/toolbox/typescript.svg',
  JavaScript: '/tools/toolbox/javascript.svg',
  React: '/tools/toolbox/react.svg',
  'Next.js': '/tools/toolbox/nextjs.svg',
  'Tailwind CSS': '/tools/toolbox/tailwindcss.svg',
  Kotlin: '/tools/toolbox/kotlin.svg',
  Swift: '/tools/toolbox/swift.svg',
  'Node.js': '/tools/toolbox/nodejs.svg',
  NestJS: '/tools/toolbox/nestjs.svg',
  'C#': '/tools/toolbox/csharp.svg',
  Java: '/tools/toolbox/java.svg',
  PostgreSQL: '/tools/toolbox/postgresql.svg',
  MySQL: '/tools/toolbox/mysql.svg',
  'SQL Server': '/tools/toolbox/sqlserver.svg',
  MongoDB: '/tools/toolbox/mongodb.svg',
  Prisma: '/tools/toolbox/prisma.svg',
  'Sanity CMS': '/tools/toolbox/sanity.svg',
  Git: '/tools/toolbox/git.svg',
  Docker: '/tools/toolbox/docker.svg',
  AWS: '/tools/toolbox/aws.svg',
  Azure: '/tools/toolbox/azure.svg',
}

export const skillIconsDark: Record<string, string> = {
  MySQL: '/tools/toolbox/mysql-dark.svg',
  Prisma: '/tools/toolbox/prisma-dark.svg',
  AWS: '/tools/toolbox/aws-dark.svg',
}
