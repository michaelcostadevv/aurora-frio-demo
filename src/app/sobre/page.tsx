// Página Sobre — história, missão, valores, equipe e linha do tempo (todos fictícios).
import Breadcrumb from "@/components/Breadcrumb";
import CtaBand from "@/components/CtaBand";
import LazyVideo from "@/components/LazyVideo";
import Picture from "@/components/Picture";
import { certifications, company, differentials, mission, timeline, values } from "@/data/demo";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Sobre a Aurora Frio | Refrigeração em Salvador",
  description: "Conheça a história, a equipe e os valores da Aurora Frio, técnicos de refrigeração em Salvador desde 2014. Fale com a gente.",
  path: "/sobre",
});

export default function AboutPage() {
  return (
    <>
      <header className="page-hero page-hero--media">
        <div className="media" style={{ position: "absolute", inset: 0 }}>
          <Picture name="imagem-equipe" alt="Técnicos uniformizados de costas em um galpão de refrigeração organizado" className="media__poster" priority parallax={0.05} />
        </div>
        <div className="page-hero__shade" aria-hidden="true" />
        <div className="container">
          <Breadcrumb items={[{ name: "Sobre", path: "/sobre" }]} />
          <p className="eyebrow">Sobre nós</p>
          <h1 className="h1">Uma equipe de refrigeração feita em Salvador</h1>
          <p className="lead">{mission}</p>
        </div>
      </header>

      <section className="section theme-white about" aria-labelledby="historia-title">
        <LazyVideo name="fundo-ar" alt="" className="bg-video" />
        <div className="container about__grid">
          <div className="prose" data-reveal>
            <p className="eyebrow">Nossa história</p>
            <h2 id="historia-title" className="h2">De um furgão a mais de 5.000 equipamentos instalados</h2>
            <p>A {company.name} nasceu em {company.foundedYear}, quando dois técnicos de refrigeração decidiram atender Salvador com o capricho que faltava no mercado: horário cumprido, orçamento claro e serviço limpo.</p>
            <p>Com o tempo, vieram os comércios, as câmaras frias e o plantão 24 horas. O que não mudou foi o jeito de trabalhar: técnico uniformizado, peça original, nota fiscal e garantia por escrito.</p>
            <ul className="certs" aria-label="Certificações (demonstração)">
              {certifications.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <p className="demo-note">História, certificações e números fictícios (demonstração).</p>
          </div>
          <div className="about__img" data-reveal>
            <Picture name="imagem-sobre" alt="Loja de refrigeração com aparelhos de ar-condicionado em exposição" sizes="(min-width: 900px) 50vw, 100vw" parallax={0.06} />
          </div>
        </div>
      </section>

      <section className="section theme-light" aria-labelledby="valores-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Missão e valores</p>
            <h2 id="valores-title" className="h2">O que guia cada visita técnica</h2>
            <p className="lead">{mission}</p>
          </div>
          <div className="values">
            {values.map((v, i) => (
              <div key={v.title} className="glass" data-reveal style={{ ["--d" as string]: `${i * 0.06}s` }}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
          <div className="diffs" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", marginTop: "3rem" }}>
            {differentials.map((d) => (
              <div key={d.title} className="diff glass" data-reveal>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section theme-dark" aria-labelledby="timeline-title">
        <div className="container split">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Linha do tempo</p>
            <h2 id="timeline-title" className="h2">Doze anos de refrigeração em Salvador</h2>
            <p className="lead">Linha do tempo fictícia, para demonstração.</p>
          </div>
          <ol className="timeline">
            {timeline.map((t) => (
              <li key={t.year} data-reveal>
                <span className="timeline__year">{t.year}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section theme-white" aria-labelledby="equipe-title">
        <div className="container about__grid">
          <div className="about__img about__img--team" data-reveal style={{ marginTop: 0 }}>
            <Picture name="imagem-equipe" alt="Equipe de técnicos de refrigeração uniformizados, vistos de costas, organizando ferramentas" sizes="(min-width: 900px) 50vw, 100vw" />
          </div>
          <div data-reveal>
            <p className="eyebrow">Equipe</p>
            <h2 id="equipe-title" className="h2">Técnicos treinados, identificados e equipados</h2>
            <p className="lead">Cada técnico passa por treinamento interno em instalação, segurança elétrica, trabalho em altura e manuseio de fluidos refrigerantes antes de ir a campo.</p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
