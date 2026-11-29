// Artigo do blog (fictício) — JSON-LD BlogPosting + BreadcrumbList.
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { company, posts } from "@/data/demo";
import { abs, pageMeta } from "@/lib/seo";
import { posterSrc } from "@/lib/media";

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: p.metaTitle, description: p.metaDescription, path: `/blog/${p.slug}`, type: "article" });
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const img = posterSrc(p.image);
  const others = posts.filter((x) => x.slug !== p.slug);
  const date = new Date(p.date + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: p.metaDescription,
          datePublished: p.date,
          image: abs(`/images/posters/${p.image}.webp`),
          mainEntityOfPage: abs(`/blog/${p.slug}`),
          author: { "@type": "Organization", name: company.name },
          publisher: { "@id": `${company.url}/#empresa` },
        }}
      />
      <header className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ name: "Blog", path: "/blog" }, { name: p.title, path: `/blog/${p.slug}` }]} />
          <p className="eyebrow"><time dateTime={p.date}>{date}</time> · {p.readMinutes} min de leitura</p>
          <h1 className="h1">{p.title}</h1>
          <p className="lead">{p.excerpt}</p>
        </div>
      </header>
      <section className="section theme-white">
        <div className="container prose">
          <figure className="article-cover">
            <img src={img.src} srcSet={img.srcSet} sizes="(min-width: 800px) 72ch, 100vw" width={1280} height={720} alt={p.imageAlt} />
          </figure>
          {p.sections.map((s) => (
            <section key={s.h2}>
              <h2>{s.h2}</h2>
              {s.p.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
            </section>
          ))}
          <p className="demo-note">Artigo de demonstração.</p>
          <h2>Leia também</h2>
          <ul>
            {others.map((o) => <li key={o.slug}><Link href={`/blog/${o.slug}`}>{o.title}</Link></li>)}
            <li><Link href="/servicos/manutencao-ar-condicionado">Manutenção de ar-condicionado em Salvador</Link></li>
            <li><Link href="/servicos/higienizacao-ar-condicionado">Higienização de ar-condicionado</Link></li>
          </ul>
        </div>
      </section>
      <CtaBand />
    </article>
  );
}
