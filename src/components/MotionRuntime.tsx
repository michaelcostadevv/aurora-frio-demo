"use client";
// Camada de movimento 2D (um único componente para todo o site, JS pequeno):
// - revelação ao rolar ([data-reveal]) com IntersectionObserver
// - parallax leve ([data-parallax="0.1"]) apenas com translateY
// - cursor com brilho frio (só desktop com mouse)
// - botões acessíveis: pausar animações/vídeos e som de ventilador (desligado por padrão)
// Acessibilidade: sem JS ou com prefers-reduced-motion o conteúdo fica 100% visível.
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MOTION_EVENT, prefersReducedMotion } from "@/lib/media";

export default function MotionRuntime() {
  const pathname = usePathname();
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState(false);
  const audio = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);
  const cursor = useRef<HTMLDivElement>(null);

  // Revelação + parallax (refeito a cada troca de página)
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)"));
    if (reduce) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((e) => io.observe(e));

    const par = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let raf = 0;
    const tick = () => {
      raf = 0;
      if (document.documentElement.dataset.motion === "paused") return;
      const vh = window.innerHeight;
      for (const el of par) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) continue;
        const k = parseFloat(el.dataset.parallax || "0.08");
        const offset = (r.top + r.height / 2 - vh / 2) * -k;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.08)`;
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    if (par.length) { tick(); window.addEventListener("scroll", onScroll, { passive: true }); }
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [pathname]);

  // Cursor personalizado (apenas ponteiro fino e com hover)
  useEffect(() => {
    const el = cursor.current;
    if (!el || !matchMedia("(hover: hover) and (pointer: fine)").matches || prefersReducedMotion()) return;
    document.documentElement.classList.add("has-cursor");
    let x = -100, y = -100, cx = x, cy = y, raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      el.classList.toggle("is-hover", !!t.closest("a, button, summary, input, select, textarea, [data-hover-video]"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  // Pausa global: para vídeos em loop, animações CSS e o scrub.
  const togglePause = () => {
    const next = !paused;
    setPaused(next);
    if (next) document.documentElement.dataset.motion = "paused";
    else delete document.documentElement.dataset.motion;
    document.querySelectorAll("video").forEach((v) => { if (next) v.pause(); });
    window.dispatchEvent(new Event(MOTION_EVENT));
  };

  // Som de ventilador: ruído marrom filtrado gerado com Web Audio (sem arquivo de áudio).
  const toggleSound = async () => {
    if (!audio.current) {
      const ctx = new AudioContext();
      const len = ctx.sampleRate * 4;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.2;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf; src.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 520;
      const gain = ctx.createGain(); gain.gain.value = 0;
      src.connect(lp).connect(gain).connect(ctx.destination);
      src.start();
      audio.current = { ctx, gain };
    }
    const { ctx, gain } = audio.current;
    const on = !sound;
    if (on) await ctx.resume();
    gain.gain.setTargetAtTime(on ? 0.22 : 0, ctx.currentTime, 0.4);
    setSound(on);
  };

  return (
    <>
      <div ref={cursor} className="cursor-glow" aria-hidden="true" />
      <div className="dock" role="group" aria-label="Controles de mídia">
        <button className="dock__btn" onClick={togglePause} aria-pressed={paused}>
          <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
          <span className="dock__label">{paused ? "Retomar animações" : "Pausar animações"}</span>
        </button>
        <button className="dock__btn" onClick={toggleSound} aria-pressed={sound}>
          <span aria-hidden="true">{sound ? "🔊" : "🔈"}</span>
          <span className="dock__label">{sound ? "Desligar som ambiente" : "Ligar som de ventilador"}</span>
        </button>
      </div>
    </>
  );
}
