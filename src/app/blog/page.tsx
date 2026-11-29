// Blog — 3 artigos fictícios de demonstração, com URLs amigáveis.
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import CtaBand from "@/components/CtaBand";
import { posts } from "@/data/demo";
import { pageMeta } from "@/lib/seo";
import { posterSrc } from "@/lib/media";

export const metadata = pageMeta({
  title: "Blog de Ar-Condicionado e Refrigeração | Aurora Frio",
  description: "Dicas de manutenção de ar-condicionado, limpeza de filtro e escolha de split. Conteúdo da Aurora Frio, em Salvador. Leia agora.",
  path: "/blog",
});

const fmtDate = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });

export default function BlogPage() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ name: "Blog", path: "/blog" }]} />
          <p className="eyebrow">Blog</p>
          <h1 className="h1">Dicas de manutenção de ar-condicionado</h1>
          <p className="lead">Conteúdo prático para fazer o seu aparelho durar mais e gastar menos. (Artigos de demonstração.)</p>
        </div>
      </header>
      <section className="section theme-light" aria-label="Artigos">
        <div className="container posts">
          {posts.map((p, i) => {
            const img = posterSrc(p.image);
            return (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="post-card" data-reveal style={{ ["--d" as string]: `${i * 0.08}s` }}>
                <img src={img.src} srcSet={img.srcSet} sizes="(min-width: 900px) 33vw, 100vw" width={1280} height={720} alt={p.imageAlt} loading="lazy" />
                <div className="post-card__body">
                  <time dateTime={p.date}>{fmtDate(p.date)} · {p.readMinutes} min de leitura</time>
                  <h2>{p.title}</h2>
                  <p>{p.excerpt}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
