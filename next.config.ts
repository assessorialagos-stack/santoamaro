import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fixa a raiz do Turbopack neste diretório (mesmo ajuste do site da Lagos).
  turbopack: {
    root: __dirname,
  },
  // URLs do site antigo (construtor da Sideral Host) que deixam de existir.
  async redirects() {
    return [
      { source: "/aviso-legal", destination: "/privacidade", permanent: true },
    ];
  },
};

export default nextConfig;
