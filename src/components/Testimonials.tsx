"use client";
// Carrossel de depoimentos (fictícios) com transição de fade + slide.
// Acessibilidade: região com aria-roledescription, botões anterior/próximo,
// pausa automática no hover/foco e botão de pausa; respeita reduced-motion.
import { useCallback, useEffect, useState } from "react";
import { prefersReducedMotion, MOTION_EVENT } from "@/lib/media";

type T = { name: string; role: string; rating: number; text: string };

export default function Testimonials({ items }: { items: T[] }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [auto, setAuto] = useState(true);
  const [hold, setHold] = useState(false);
  const go = useCallback((d: number) => { setDir(d); setI((x) => (x + d + items.length) % items.length); }, [items.length]);

  useEffect(() => {
    const sync = () => { if (prefersReducedMotion() || document.documentElement.dataset.motion) setAuto(false); };
    sync();
    window.addEventListener(MOTION_EVENT, sync);
    return () => window.removeEventListener(MOTION_EVENT, sync);
  }, []);
  useEffect(() => {
    if (!auto || hold) return;
    const t = setInterval(() => go(1), 6500);
    return () => clearInterval(t);
  }, [auto, hold, go]);

  return (
    <div
      className="testi"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Depoimentos de clientes (demonstração)"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <div className="testi__track" aria-live={auto ? "off" : "polite"}>
        {items.map((t, k) => (
          <figure
            key={t.name}
            className={`testi__card glass ${k === i ? "is-active" : ""}`}
            style={{ ["--dir" as string]: dir }}
            aria-roledescription="slide"
            aria-label={`${k + 1} de ${items.length}`}
            aria-hidden={k !== i}
          >
            <div className="stars" aria-label={`Nota ${t.rating} de 5`}>{"★".repeat(t.rating)}</div>
            <blockquote><p>“{t.text}”</p></blockquote>
            <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="testi__controls">
        <button className="icon-btn" onClick={() => go(-1)} aria-label="Depoimento anterior">←</button>
        <div className="testi__dots" aria-hidden="true">
          {items.map((t, k) => <span key={t.name} className={k === i ? "on" : ""} />)}
        </div>
        <button className="icon-btn" onClick={() => go(1)} aria-label="Próximo depoimento">→</button>
        <button className="icon-btn icon-btn--text" onClick={() => setAuto((a) => !a)} aria-pressed={!auto}>
          {auto ? "Pausar" : "Reproduzir"}<span className="sr-only"> rotação automática</span>
        </button>
      </div>
      <p className="demo-note">Depoimentos fictícios, apenas para demonstração.</p>
    </div>
  );
}
