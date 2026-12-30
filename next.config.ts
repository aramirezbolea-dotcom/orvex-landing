import type { NextConfig } from "next";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'" },
];

// Las direcciones antiguas llevan a la nueva, para que sigan valiendo los enlaces
// ya enviados. Se deja fuera el archivo con el que Google comprueba que la web es mía.
const OLD_HOSTS = ["vexel-webs.vercel.app", "orvex-landing.vercel.app"];

const nextConfig: NextConfig = {
  async redirects() {
    return OLD_HOSTS.map((host) => ({
      source: "/:path((?!googlee1fa6522071c1f3e\\.html).*)",
      has: [{ type: "host" as const, value: host }],
      destination: "https://vexelwebs.es/:path",
      permanent: true,
    }));
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
