/** @type {import('next').NextConfig} */
const nextConfig = {
  // SEO & Performance optimizations
  compress: true, // Enable gzip compression
  poweredByHeader: false, // Remove X-Powered-By header for security
  
  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'], // Modern image formats
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Headers for SEO, security, and performance
  async headers() {
    return [
      {
        source: "/:path*.pdf",
        headers: [
          {
            key: "Content-Type",
            value: "application/pdf",
          },
          {
            key: "Content-Disposition",
            value: "inline",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        // Cache static assets aggressively
        source: "/(.*)\\.(jpg|jpeg|png|gif|ico|svg|webp|avif)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Cache fonts
        source: "/(.*)\\.(woff|woff2|ttf|otf)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  // Pages and posts that were removed, so old links don't 404.
  async redirects() {
    const removedPosts = [
      "building-reliable-backend-services-laravel-nestjs",
      "end-to-end-api-contracts-laravel-nestjs-teams",
      "optimizing-database-queries-laravel",
      "building-scalable-restful-apis-laravel",
      "getting-started-ai-ml-python",
    ];
    return [
      { source: "/skills", destination: "/experience", permanent: true },
      ...removedPosts.map((slug) => ({
        source: `/blog/${slug}`,
        destination: "/blog",
        permanent: true,
      })),
    ];
  },

  async rewrites() {
    return [];
  },

  webpack: (config, { dev, isServer }) => {
    if (isServer) {
      // Keep server chunk lookup aligned with emitted files under `.next/server/chunks`.
      config.output.chunkFilename = "chunks/[id].js";
    }

    if (dev) {
      // Prevent intermittent ENOENT errors from webpack filesystem pack cache.
      config.cache = false;
    }

    return config;
  },
};

module.exports = nextConfig;
