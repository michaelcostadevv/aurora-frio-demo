"use client";
// Vídeo "scroll-linked": a seção fica fixa (sticky) e o vídeo avança quadro a quadro
// conforme a rolagem, com scrub do GSAP ScrollTrigger (2D, sem tempo fixo).
// Os textos (etapas/explicação) são HTML renderizado no servidor — indexáveis.
// Fallback: mobile, reduced-motion, economia de dados → vídeo em loop ou só o poster,
// com as etapas em lista (todo o conteúdo continua visível).
import { useEffect, useRef, useState, type ReactNode } from "react";
import { canPlayVideo, isSlowConnection, MOTION_EVENT, posterSrc, prefersReducedMotion, videoSrc } from "@/lib/media";
import LazyVideo from "./LazyVideo";

type Props = {
  name: string;
  alt: string;
  id?: string;
  theme?: "dark" | "light";
  steps?: { title: string; text: string }[];
  /** rótulo exibido acima das etapas */
  eyebrow?: string;
  heading: ReactNode;
  children?: ReactNode;
};

export default function ScrollVideo({ name, alt, id, theme = "dark", steps, eyebrow, heading, children }: Props) {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [scrub, setScrub] = useState(false); // false = layout de fallback (lista + loop)
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const poster = posterSrc(name);

  // Decide o modo: scrub só em telas largas, com movimento permitido e boa conexão.
  useEffect(() => {
    const mq = matchMedia("(min-width: 900px)");
    const decide = () => setScrub(mq.matches && !prefersReducedMotion() && !isSlowConnection());
    decide();
    mq.addEventListener("change", decide);
    return () => mq.removeEventListener("change", decide);
  }, []);

  useEffect(() => {
    if (!scrub) return;
    const sec = section.current;
    const v = video.current;
    if (!sec || !v) return;
    let killed = false;
    let cleanup = () => {};

    // Carrega o vídeo inteiro como blob quando a seção se aproxima: o seek fica instantâneo.
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const src = videoSrc(name);
      const type = v.canPlayType('video/webm; codecs="vp9"') ? src.webm : src.mp4;
      try {
        const blob = await (await fetch(type)).blob();
        if (killed) return;
        v.src = URL.createObjectURL(blob);
      } catch {
        v.src = type;
      }
      v.load();

      // GSAP carregado sob demanda (fora do bundle inicial).
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (killed) return;
      gsap.registerPlugin(ScrollTrigger);
      const state = { t: 0 };
      const n = steps?.length || 0;
      const tween = gsap.to(state, {
        t: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sec,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: (self) => {
            setProgress(self.progress);
            if (n) setActive(Math.min(n - 1, Math.floor(self.progress * n * 0.999)));
          },
        },
        onUpdate: () => {
          if (v.duration && !Number.isNaN(v.duration) && !document.documentElement.dataset.motion) {
            v.currentTime = state.t * (v.duration - 0.05);
          }
        },
      });
      cleanup = () => { tween.scrollTrigger?.kill(); tween.kill(); };
    }, { rootMargin: "100% 0px" });
    io.observe(sec);
    const onMotion = () => { if (!canPlayVideo()) v.pause(); };
    window.addEventListener(MOTION_EVENT, onMotion);
    return () => {
      killed = true;
      io.disconnect();
      cleanup();
      window.removeEventListener(MOTION_EVENT, onMotion);
    };
  }, [scrub, name, steps?.length]);

  return (
    <section ref={section} id={id} className={`scrollvid scrollvid--${theme} ${scrub ? "is-scrub" : "is-static"}`} aria-labelledby={id ? `${id}-title` : undefined}>
      <div className="scrollvid__sticky">
        <div className="scrollvid__media">
          {scrub ? (
            <>
              <img className="media__poster" src={poster.src} srcSet={poster.srcSet} sizes="60vw" width={1280} height={720} alt={alt} loading="lazy" />
              <video ref={video} className="scrollvid__video" muted playsInline preload="none" width={1280} height={720} aria-hidden="true" tabIndex={-1} />
            </>
          ) : (
            <LazyVideo name={name} alt={alt} sizes="(min-width: 900px) 60vw, 100vw" />
          )}
          <div className="scrollvid__shade" aria-hidden="true" />
          {scrub && (
            <div className="scrollvid__bar" aria-hidden="true">
              <span style={{ transform: `scaleX(${progress})` }} />
            </div>
          )}
        </div>
        <div className="scrollvid__copy">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 id={id ? `${id}-title` : undefined} className="h2">{heading}</h2>
          {children}
          {steps && (
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title} className={`steps__item ${!scrub || i === active ? "is-active" : ""} ${scrub && i < active ? "is-done" : ""}`}>
                  <span className="steps__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="steps__title">{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}
