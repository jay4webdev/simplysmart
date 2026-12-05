/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true },
  experimental: {
    // Keep native/WASM data drivers out of the server bundle (resolved at runtime)
    serverComponentsExternalPackages: ["pg", "pg-protocol", "pg-types", "pg-cloudflare", "pg-numeric", "@electric-sql/pglite"],
  },
  async headers() {
    return [
      {
        source: "/((?!api).*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};
export default nextConfig;
