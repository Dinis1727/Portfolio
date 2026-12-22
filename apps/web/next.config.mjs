/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static hosting serves the exported files without a running Node.js service.
  ...(process.env.NEXT_STATIC_EXPORT === '1' ? { output: 'export' } : {}),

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
