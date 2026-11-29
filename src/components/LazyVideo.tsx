"use client";
// Vídeo decorativo com carregamento sob demanda.
// Performance: poster <img> (WebP + srcset) aparece primeiro; as <source> só são
// inseridas quando o vídeo entra na tela (mode "inview"), no hover/foco do card
// (mode "hover") ou depois do evento load da página (mode "hero").
// Acessibilidade: vídeo com aria-hidden; o poster carrega o texto alternativo.
import { useEffect, useRef, useState } from "react";
import { canPlayVideo, MOTION_EVENT, posterSrc, videoSrc } from "@/lib/media";

type Props = {
  name: string;
  alt: string;
  mode?: "inview" | "hover" | "hero";
  className?: string;
  sizes?: string;
  priority?: boolean; // hero: poster com fetchpriority alto (LCP)
  posterName?: string;
};

export default function LazyVideo({ name, alt, mode = "inview", className = "", sizes = "100vw", priority = false, posterName }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);
  const wantPlay = useRef(false);
  const poster = posterSrc(posterName || name);
  const src = videoSrc(name);

  useEffect(() => {
    const el = wrap.current;
    const v = video.current;
    if (!el || !v) return;
    let visible = false;
    let hovering = false;

    const want = () => canPlayVideo() && (mode === "hover" ? hovering || (visible && !matchMedia("(hover: hover)").matches) : visible);
    const sync = () => {
      wantPlay.current = want();
      if (wantPlay.current) {
        setLoad(true);
        if (v.readyState > 0) v.play().catch(() => {});
      } else v.pause();
    };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { rootMargin: "150px" });

    let started = false;
    let fallback = 0;
    const start = () => { if (!started) { started = true; io.observe(el); } };
    if (mode === "hero") {
      // LCP: o vídeo do hero só começa a baixar depois que a página terminou de carregar.
      if (document.readyState === "complete") setTimeout(start, 300);
      else window.addEventListener("load", () => setTimeout(start, 300), { once: true });
      fallback = window.setTimeout(start, 3000); // segurança caso o evento load já tenha passado
    } else start();

    const card = (el.closest("[data-hover-video]") as HTMLElement) || el;
    const enter = () => { hovering = true; sync(); };
    const leave = () => { hovering = false; sync(); };
    if (mode === "hover") {
      card.addEventListener("pointerenter", enter);
      card.addEventListener("pointerleave", leave);
      card.addEventListener("focusin", enter);
      card.addEventListener("focusout", leave);
    }
    window.addEventListener(MOTION_EVENT, sync);
    // Reage na hora se o visitante ligar/desligar as animações do sistema.
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      clearTimeout(fallback);
      io.disconnect();
      window.removeEventListener(MOTION_EVENT, sync);
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointerleave", leave);
      card.removeEventListener("focusin", enter);
      card.removeEventListener("focusout", leave);
    };
  }, [mode]);

  // Quando as <source> entram no DOM, recarrega o elemento e toca se ainda for desejado.
  useEffect(() => {
    const v = video.current;
    if (!load || !v) return;
    v.load();
    if (wantPlay.current) v.play().catch(() => {});
  }, [load]);

  return (
    <div ref={wrap} className={`media ${playing ? "is-playing" : ""} ${className}`}>
      {/* CLS: largura/altura definidas (16:9) */}
      <img
        className="media__poster"
        src={poster.src}
        srcSet={poster.srcSet}
        sizes={sizes}
        width={1280}
        height={720}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        {...(priority ? { fetchPriority: "high" as const } : {})}
      />
      <video
        ref={video}
        className="media__video"
        muted
        loop
        playsInline
        preload="none"
        width={1280}
        height={720}
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {load && <source src={src.webm} type="video/webm" />}
        {load && <source src={src.mp4} type="video/mp4" />}
      </video>
    </div>
  );
}
