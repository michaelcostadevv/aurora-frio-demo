"use client";
// Número com contagem animada ao entrar na tela.
// SEO/no-JS: o valor final já vem no HTML; a animação só roda no navegador.
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/media";

type Props = { value: number; prefix?: string; suffix?: string; decimals?: number };
const fmt = (n: number, d: number) => n.toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d });

export default function Counter({ value, prefix = "", suffix = "", decimals = 0 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<string>(fmt(value, decimals));
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    setShown(fmt(0, decimals));
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const dur = 1600;
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        setShown(fmt(value * eased, decimals));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value, decimals]);
  return <span ref={ref} className="counter">{prefix}{shown}{suffix}</span>;
}
