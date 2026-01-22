/** @type {import('next').NextConfig} */
const nextConfig = {
  // %100 SSR - Client-side rendering yok
  // Her sayfa sunucuda render edilecek

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    // SEO için resim optimizasyonu
    formats: ['image/avif', 'image/webp'],
  },

  // Performans optimizasyonları
  poweredByHeader: false,
  compress: true,

  // Strict SSR modları
  experimental: {
    // PPR (Partial Prerendering) kapalı - tam SSR
  },

  // Headers for SEO
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'index, follow',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
