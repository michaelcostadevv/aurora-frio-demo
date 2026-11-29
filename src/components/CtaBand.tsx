// Faixa de chamada para orçamento (reutilizada nas páginas internas).
import Link from "next/link";
import { whatsappLink } from "@/data/demo";

export default function CtaBand({ title = "Precisa de um técnico de refrigeração em Salvador?", text = "Envie fotos do equipamento pelo WhatsApp e receba um orçamento sem compromisso." }: { title?: string; text?: string }) {
  return (
    <section className="cta-band theme-dark" aria-labelledby="cta-title">
      <div className="container cta-band__inner" data-reveal>
        <div>
          <h2 id="cta-title" className="h2">{title}</h2>
          <p className="lead">{text}</p>
        </div>
        <div className="btn-row">
          <Link href="/contato#orcamento" className="btn btn--primary">Solicitar orçamento</Link>
          <a href={whatsappLink()} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
