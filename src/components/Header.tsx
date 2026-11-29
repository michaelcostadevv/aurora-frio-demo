"use client";
// Header fixo + menu mobile acessível (aria-expanded, Esc fecha, foco devolvido ao botão).
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const NAV = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/sobre", label: "Sobre" },
  { href: "/#depoimentos", label: "Depoimentos" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btn.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header ${scrolled || pathname !== "/" ? "is-solid" : ""} ${open ? "is-open" : ""}`}>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <div className="container site-header__bar">
        <Link href="/" className="logo" aria-label="Aurora Frio — página inicial">
          <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
            <path d="M16 2v28M4 9l24 14M4 23L28 9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <circle cx="16" cy="16" r="4" fill="#00C2FF" />
          </svg>
          <span>Aurora<b>Frio</b></span>
        </Link>
        <nav id="menu-principal" className="site-nav" aria-label="Menu principal">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}><Link href={n.href} onClick={() => setOpen(false)}>{n.label}</Link></li>
            ))}
          </ul>
          <Link href="/contato#orcamento" className="btn btn--primary site-nav__cta" onClick={() => setOpen(false)}>Solicitar orçamento</Link>
        </nav>
        <button
          ref={btn}
          className="menu-btn"
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
          <span className="menu-btn__lines" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
