// Static hosting serves the exported files without a running Node.js service.
const isStaticExport = process.env.NEXT_STATIC_EXPORT === '1'

const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  {
    key: 'Content-Security-Policy',
    value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Esconde o botão "N" do Next.js durante o desenvolvimento.
  devIndicators: false,

  // The static export has no server: it leaves out `route.js` files, and its
  // contact form uses Formspree instead of /api/contact. Its headers are in render.yaml.
  pageExtensions: isStaticExport ? ['tsx', 'ts'] : ['tsx', 'ts', 'js'],
  env: { NEXT_PUBLIC_STATIC_EXPORT: isStaticExport ? '1' : '' },
  ...(isStaticExport
    ? { output: 'export' }
    : { headers: async () => [{ source: '/:path*', headers: securityHeaders }] }),

  // Otimização de imagens (ideal para portfólio)
  images: {
    formats: ['image/avif', 'image/webp'],
  },

  // Type errors must fail the production build.
  typescript: { ignoreBuildErrors: false },

  // Otimização de headers HTTP
  compress: true,
  poweredByHeader: false,

  // Mantem config estavel em producao
  experimental: {},
}

export default nextConfig
