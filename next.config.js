/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  compress: true,
  poweredByHeader: false,

  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "admin.nakamastore.ma",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "nakamastore.ma",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },

  async headers() {
    // In dev, /_next/static chunk names are NOT content-hashed, so an immutable
    // header makes browsers keep stale CSS/JS (and causes hydration mismatches).
    const isProd = process.env.NODE_ENV === "production";
    return [
      ...(isProd
        ? [
            {
              source: "/_next/static/(.*)",
              headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
            },
          ]
        : []),
      {
        source: "/images/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
