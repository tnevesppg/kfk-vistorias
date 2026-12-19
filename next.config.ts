import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // the orçamento form sends up to 10 photos (see lib/fotos.ts); the default limit is 1 MB
  experimental: { serverActions: { bodySizeLimit: "14mb" } },
  async redirects() {
    // the old combined page was split into two
    return [{ source: "/servicos/avaliacao-e-pericia", destination: "/servicos/avaliacao-de-imoveis", permanent: true }];
  },
  images: {
    qualities: [75, 90],
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
