// Tela compartilhada pelas páginas 404 e 500.
import Link from "next/link";
import { asset } from "@/lib/media";

export default function ErrorScreen({ code, title, text }: { code: string; title: string; text: string }) {
  return (
    <section className="error-page" aria-labelledby="erro-titulo">
      <img src={asset("/images/imagem-404.webp")} width={1600} height={900} alt="Ar-condicionado split com suave luz azul em ambiente escuro" />
      <div className="container">
        <p className="error-page__code" aria-hidden="true">{code}</p>
        <h1 id="erro-titulo" className="h2">{title}</h1>
        <p className="lead" style={{ margin: "0 auto 2rem", color: "#cfe2ee" }}>{text}</p>
        <div className="btn-row">
          <Link href="/" className="btn btn--primary">Voltar para a página inicial</Link>
          <Link href="/servicos" className="btn btn--ghost">Ver serviços</Link>
        </div>
      </div>
    </section>
  );
}
