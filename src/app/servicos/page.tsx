// Índice de serviços — hub de links internos para todas as páginas de serviço (SEO).
import Breadcrumb from "@/components/Breadcrumb";
import CtaBand from "@/components/CtaBand";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/demo";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Serviços de Refrigeração em Salvador | Aurora Frio",
  description: "Instalação de split, manutenção de ar-condicionado, recarga de gás, freezers, câmaras frias e plantão 24h em Salvador. Veja e peça orçamento.",
  path: "/servicos",
});

export default function ServicesPage() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ name: "Serviços", path: "/servicos" }]} />
          <p className="eyebrow">Serviços</p>
          <h1 className="h1">Serviços de ar-condicionado e refrigeração em Salvador</h1>
          <p className="lead">Do split residencial à refrigeração industrial: escolha o serviço para ver o que está incluído, as etapas e as dúvidas frequentes.</p>
        </div>
      </header>
      <section className="section theme-light" aria-label="Lista de serviços">
        <div className="container services-grid">
          {services.map((s, i) => <ServiceCard key={s.slug} s={s} as="h2" delay={(i % 3) * 0.08} />)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
