/** @type {import('next').NextConfig} */
const nextConfig = {
  // Since Next.js 16.4, Turbopack traces every installed package into routes that
  // import a .wasm module (https://github.com/vercel/next.js/issues/100314). Prisma 7's
  // generated client imports its query compiler as one, and OpenNext bundles every
  // traced .wasm file into the Worker, which then exceeds Cloudflare's size limit.
  // Keep the .wasm files of the Prisma CLI, Tailwind CSS and other dev tools out of
  // those traces.
  // Remove this once the Next.js issue is fixed.
  outputFileTracingExcludes: {
    "*": [
      "node_modules/prisma/**",
      "node_modules/@prisma/dev/**",
      "node_modules/@electric-sql/**",
      "node_modules/miniflare/**",
      "node_modules/@tailwindcss/**",
      "node_modules/next/dist/compiled/@mswjs/interceptors/ClientRequest/llhttp/**",
      "node_modules/next/dist/compiled/source-map08/mappings.wasm",
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          // Cloudflare adds its Web Analytics script (static.cloudflareinsights.com) to
          // every page, and the script reports page views to cloudflareinsights.com.
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://visits.apoorvdarshan.com https://cloudflareinsights.com; frame-ancestors 'none'",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
