import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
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
