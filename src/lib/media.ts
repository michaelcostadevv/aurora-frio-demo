// Performance + acessibilidade: decide se a página pode tocar vídeo automaticamente.
// Retorna false com prefers-reduced-motion, modo de economia de dados, conexão lenta
// (Network Information API) ou quando o visitante pausou as animações no botão global.

type NetInfo = { saveData?: boolean; effectiveType?: string };

export function isSlowConnection(): boolean {
  if (typeof navigator === "undefined") return false;
  const c = (navigator as Navigator & { connection?: NetInfo }).connection;
  return !!c && (!!c.saveData || /(^|-)(2g|3g)$/.test(c.effectiveType || ""));
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function motionPaused(): boolean {
  return typeof document !== "undefined" && document.documentElement.dataset.motion === "paused";
}

export function canPlayVideo(): boolean {
  return !prefersReducedMotion() && !isSlowConnection() && !motionPaused();
}

export const MOTION_EVENT = "aurora:motion";

/** Caminhos padronizados de mídia gerada no Google Flow. */
export const videoSrc = (name: string) => ({ webm: `/video/${name}.webm`, mp4: `/video/${name}.mp4` });
export const posterSrc = (name: string) => ({
  src: `/images/posters/${name}.webp`,
  srcSet: `/images/posters/${name}-640.webp 640w, /images/posters/${name}.webp 1280w`,
});
