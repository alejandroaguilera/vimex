import type { NextConfig } from "next";

const config: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  // El script de arranque usa estos archivos fuera del bundle.
  outputFileTracingIncludes: { "/": ["./prisma/**", "./node_modules/.prisma/client/**", "./node_modules/@prisma/client/**"] },
  images: { formats: ["image/webp"], deviceSizes: [420, 640, 828, 1080, 1440, 1920], imageSizes: [96, 160, 256, 340] },
  experimental: { serverActions: { bodySizeLimit: "12mb" } },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    }];
  },
};
export default config;
