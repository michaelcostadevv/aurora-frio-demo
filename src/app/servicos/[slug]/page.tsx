// Páginas de serviço pré-renderizadas (generateStaticParams) — uma URL amigável por serviço.
// SEO: H1 único, metadata própria, JSON-LD Service + FAQPage + BreadcrumbList.
import Link from "next/link";
import { notFound } from "next/navigation";
import LazyVideo from "@/components/LazyVideo";
import Breadcrumb from "@/components/Breadcrumb";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import ServiceCard from "@/components/ServiceCard";
import JsonLd from "@/components/JsonLd";
import { getService, services, whatsappLink } from "@/data/demo";
import { pageMeta, serviceLd } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/servicos/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = s.related.map((r) => getService(r)!).filter(Boolean);

  return (
    <article>
      <JsonLd data={serviceLd(s)} />
      <header className="page-hero page-hero--media">
        <LazyVideo name={s.video} posterName={s.poster} alt={s.posterAlt} priority />
        <div className="page-hero__shade" aria-hidden="true" />
        <div className="container">
          <Breadcrumb items={[{ name: "Serviços", path: "/servicos" }, { name: s.name, path: `/servicos/${s.slug}` }]} />
          <p className="eyebrow">Serviço · Salvador e Região Metropolitana</p>
          <h1 className="h1">{s.h1}</h1>
          <p className="lead">{s.short}</p>
          <div className="btn-row">
            <Link href="/contato#orcamento" className="btn btn--primary">Solicitar orçamento</Link>
            <a href={whatsappLink(`Olá! Quero um orçamento de ${s.name.toLowerCase()}.`)} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
          </div>
        </div>
      </header>

      <section className="section theme-white" aria-labelledby="intro-title">
        <div className="container split">
          <div className="prose" data-reveal>
            <h2 id="intro-title" className="h2">{s.name} com quem entende de refrigeração</h2>
            {s.intro.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            <h2>O que está incluído</h2>
            <ul className="check-list">
              {s.included.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
          <aside className="aside-card glass" data-reveal aria-labelledby="aside-title">
            <h2 id="aside-title">Orçamento rápido</h2>
            <p className="muted">Envie fotos do equipamento e do local pelo WhatsApp. Respondemos com valor e prazo.</p>
            <ul className="check-list" style={{ marginBottom: "1.5rem" }}>
              <li>Técnicos uniformizados</li>
              <li>Peças originais</li>
              <li>Nota fiscal e garantia escrita</li>
            </ul>
            <a href={whatsappLink(`Olá! Quero um orçamento de ${s.name.toLowerCase()}.`)} className="btn btn--primary btn--block" target="_blank" rel="noopener noreferrer">Pedir orçamento no WhatsApp</a>
          </aside>
        </div>
      </section>

      <section className="section theme-dark" aria-labelledby="etapas-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Etapas do serviço</p>
            <h2 id="etapas-title" className="h2">Como funciona: {s.name.toLowerCase()}</h2>
          </div>
          <ol className="step-grid">
            {s.steps.map((st, i) => (
              <li key={st.title} data-reveal style={{ ["--d" as string]: `${i * 0.08}s` }}>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section theme-light" aria-labelledby="faq-servico-title">
        <div className="container faq-wrap">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Perguntas frequentes</p>
            <h2 id="faq-servico-title" className="h2">Dúvidas sobre {s.name.toLowerCase()}</h2>
          </div>
          <Faq items={s.faq} />
        </div>
      </section>

      <section className="section theme-white" aria-labelledby="relacionados-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Veja também</p>
            <h2 id="relacionados-title" className="h2">Outros serviços de refrigeração</h2>
          </div>
          <div className="related">
            {related.map((r, i) => <ServiceCard key={r.slug} s={r} delay={i * 0.08} />)}
          </div>
        </div>
      </section>

      <CtaBand title={`Precisa de ${s.name.toLowerCase()} em Salvador?`} />
    </article>
  );
}
