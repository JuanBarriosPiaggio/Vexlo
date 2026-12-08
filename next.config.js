/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
    ],
  },
  output: 'standalone',
  // Generate unique build ID to prevent cache mismatches
  generateBuildId: async () => {
    return `build-${Date.now()}`
  },
  // Disable static optimization for pages with dynamic behavior
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  async headers() {
    return [
      {
        source: '/client/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive',
          },
        ],
      },
      {
        source: '/app-ads.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/plain',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600',
          },
        ],
      },
      {
        source: '/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
    ]
  },
  async rewrites() {
    return {
      // Serve app-ads.txt via route handler (clean text/plain, no charset quirks)
      beforeFiles: [
        {
          source: '/app-ads.txt',
          destination: '/api/app-ads',
        },
      ],
    }
  },
  async redirects() {
    return [
      // Ensure www resolves to apex so app-ads.txt / AdMob verification works
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.vexlo.co.uk' }],
        destination: 'https://vexlo.co.uk/:path*',
        permanent: true,
      },
      {
        source: '/industries/cleaning-companies',
        destination: '/ai-receptionist-cleaning-companies',
        permanent: true,
      },
      {
        source: '/industries/plumbers-heating-engineers',
        destination: '/ai-receptionist-plumbers',
        permanent: true,
      },
      {
        source: '/industries/dental-clinics',
        destination: '/ai-receptionist-dentists',
        permanent: true,
      },
      {
        source: '/industries/estate-agents',
        destination: '/ai-receptionist-estate-agents',
        permanent: true,
      },
      {
        source: '/industries/roofing-companies',
        destination: '/ai-receptionist-roofing-companies',
        permanent: true,
      },
      {
        source: '/industries/beauty-salons-barbers',
        destination: '/ai-receptionist-salons-barbers',
        permanent: true,
      },
      {
        source: '/industries/property-maintenance',
        destination: '/ai-receptionist-property-maintenance',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
