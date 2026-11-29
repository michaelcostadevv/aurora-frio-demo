/** @type {import('next').NextConfig} */
const nextConfig = {
  // SEO: exportação estática — todo o HTML é pré-renderizado no build (indexável sem JS).
  output: "export",
  // Imagens já são otimizadas manualmente (WebP + srcset) no build de mídia.
  images: { unoptimized: true },
  // GitHub Pages serve o site em /aurora-frio-demo; na Vercel fica vazio.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  trailingSlash: false,
  reactStrictMode: true,
  poweredByHeader: false,
};
export default nextConfig;
