// Home — todo o texto é pré-renderizado no HTML (SEO). Vídeos são progressivos.
import Link from "next/link";
import LazyVideo from "@/components/LazyVideo";
import ScrollVideo from "@/components/ScrollVideo";
import ServiceCard from "@/components/ServiceCard";
import Counter from "@/components/Counter";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import ContactForm from "@/components/ContactForm";
import Picture from "@/components/Picture";
import { certifications, company, differentials, featuredServices, getService, homeFaq, services, stats, testimonials, whatsappLink } from "@/data/demo";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Ar-condicionado e Refrigeração em Salvador | Aurora Frio",
  description: "Instalação de split, manutenção de ar-condicionado, freezers e câmaras frias em Salvador. Atendimento em 24h e garantia escrita. Peça orçamento.",
  path: "/",
});

const HOW_STEPS = [
  { title: "Solicite", text: "Mande fotos do ambiente ou do equipamento pelo WhatsApp ou formulário. Respondemos com um pré-orçamento." },
  { title: "Visita técnica", text: "Um técnico de refrigeração confere parede, tubulação e parte elétrica e confirma o valor final." },
  { title: "Execução", text: "Instalação ou manutenção com peças originais, proteção dos móveis e limpeza ao final." },
  { title: "Garantia", text: "Aparelho testado na sua frente, nota fiscal e garantia por escrito entregues no mesmo dia." },
];

export default function Home() {
  const featured = featuredServices.map((slug) => getService(slug)!);
  return (
    <>
      {/* ---------- HERO (A1) ---------- */}
      <section className="hero" aria-labelledby="hero-title">
        {/* LCP: o poster (WebP, fetchpriority=high) aparece primeiro; o vídeo só baixa após o load. */}
        <LazyVideo name="hero" alt="Ar-condicionado split branco instalado na parede de uma sala clara e minimalista, com luz azul de funcionamento" mode="hero" priority className="hero__media" />
        <div className="hero__shade" aria-hidden="true" />
        <div className="container hero__content">
          <p className="eyebrow">Refrigeração e climatização · Salvador, BA</p>
          <h1 id="hero-title" className="h1">Instalação e manutenção de ar-condicionado em Salvador</h1>
          <p className="lead">Atendimento rápido, técnicos certificados e garantia escrita em todo serviço — do split da sua sala à câmara fria do seu negócio.</p>
          <ul className="hero__badges">
            <li>Técnicos certificados</li>
            <li>Nota fiscal</li>
            <li>Garantia escrita</li>
          </ul>
          <div className="btn-row">
            <Link href="/contato#orcamento" className="btn btn--primary">Solicitar orçamento</Link>
            <a href={whatsappLink()} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
          </div>
        </div>
        <p className="seal" aria-label="Atendimento em até 24 horas"><span>Atendimento<br />em até<strong>24h</strong></span></p>
        <a href="#como-funciona" className="scroll-cue"><span className="scroll-cue__mouse" aria-hidden="true" />Role</a>
      </section>

      {/* ---------- Faixa de confiança ---------- */}
      <div className="trust" aria-hidden="true">
        <div className="trust__row">
          {[0, 1].map((k) => (
            <div key={k} style={{ display: "flex", gap: "3rem" }}>
              <span>Instalação de split</span><span>Manutenção de ar-condicionado</span><span>Recarga de gás</span><span>Manutenção de freezer</span><span>Câmara fria</span><span>Refrigeração comercial</span><span>Plantão 24h</span>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- COMO FUNCIONA (A2, scroll-linked) ---------- */}
      <ScrollVideo
        id="como-funciona"
        name="instalacao-scroll"
        alt="Sequência de montagem de um split: suporte na parede, unidade encaixada, tampa fechada e luz azul acesa"
        eyebrow="Como funciona"
        heading={<>Do pedido ao ar gelando, <span className="accent">em 4 etapas</span></>}
        steps={HOW_STEPS}
      >
        <p className="lead">Role a página e acompanhe a instalação de um split, etapa por etapa — do jeito que fazemos na sua casa.</p>
      </ScrollVideo>

      {/* ---------- TECNOLOGIA (A3, scroll-linked) ---------- */}
      <ScrollVideo
        id="tecnologia"
        theme="light"
        name="corte-interno-scroll"
        alt="Vista em corte de um ar-condicionado split: a carcaça fica transparente e mostra a serpentina do evaporador, o ventilador e o ar frio saindo"
        eyebrow="Tecnologia"
        heading={<>Por dentro do seu <span className="accent">ar-condicionado</span></>}
      >
        <p className="lead">Entender como o split funciona ajuda a perceber por que a manutenção de ar-condicionado faz tanta diferença no desempenho e na conta de luz.</p>
        <ul className="tech-points">
          <li><strong>Evaporador:</strong> o gás refrigerante absorve o calor do ambiente ao passar pela serpentina. Serpentina suja = menos troca de calor.</li>
          <li><strong>Ventilador (turbina):</strong> empurra o ar pela serpentina e devolve ar frio para o ambiente. Fungos e poeira aqui causam mau cheiro.</li>
          <li><strong>Gás refrigerante:</strong> circula em circuito fechado. Se falta gás, há vazamento — e a recarga de gás só resolve se ele for corrigido.</li>
          <li><strong>Filtros:</strong> seguram a poeira antes da serpentina. Devem ser limpos a cada 15 a 30 dias.</li>
        </ul>
      </ScrollVideo>

      {/* ---------- SERVIÇOS ---------- */}
      <section id="servicos" className="section theme-light" aria-labelledby="servicos-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Serviços</p>
            <h2 id="servicos-title" className="h2">Refrigeração comercial e residencial, do split à câmara fria</h2>
            <p className="lead">Cada página traz o que está incluído, as etapas e as dúvidas mais comuns.</p>
          </div>
          <div className="services-grid">
            {featured.map((s, i) => (
              <ServiceCard key={s.slug} s={s} delay={(i % 3) * 0.08} tag={s.slug === "atendimento-emergencia" ? "24 horas" : undefined} />
            ))}
          </div>
          <h3 className="h3" style={{ marginTop: "3.5rem" }}>Todos os serviços</h3>
          <ul className="svc-list">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/servicos/${s.slug}`}>{s.h1.replace(" em Salvador", "")}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- SOBRE ---------- */}
      <section id="sobre" className="section theme-white about" aria-labelledby="sobre-title">
        <LazyVideo name="fundo-ar" alt="" className="bg-video" />
        <div className="container about__grid">
          <div data-reveal>
            <div className="about__img">
              <Picture name="imagem-sobre" alt="Interior de uma loja de refrigeração com aparelhos de ar-condicionado e equipamentos expostos" sizes="(min-width: 900px) 50vw, 100vw" parallax={0.06} />
              <p className="about__float glass"><strong>Desde {company.foundedYear}</strong>cuidando do clima de casas e negócios em Salvador.</p>
            </div>
          </div>
          <div data-reveal style={{ ["--d" as string]: "0.1s" }}>
            <p className="eyebrow">Sobre a Aurora Frio</p>
            <h2 id="sobre-title" className="h2">Técnicos de refrigeração em Salvador que fazem o serviço do jeito certo</h2>
            <p className="lead">Começamos com dois técnicos e um furgão. Hoje somos uma equipe completa de instalação, manutenção e plantão 24h, atendendo residências, comércios e indústrias.</p>
            <div className="diffs">
              {differentials.map((d) => (
                <div key={d.title} className="diff glass">
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              ))}
            </div>
            <ul className="certs" aria-label="Certificações (demonstração)">
              {certifications.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <div className="about__img about__img--team">
              <Picture name="imagem-equipe" alt="Equipe de técnicos uniformizados vista de costas em um galpão limpo, preparando equipamentos" sizes="(min-width: 900px) 45vw, 100vw" />
            </div>
            <p style={{ marginTop: "1.5rem" }}><Link href="/sobre" className="btn btn--dark">Conheça nossa história</Link></p>
          </div>
        </div>
      </section>

      {/* ---------- NÚMEROS (demonstração) ---------- */}
      <section className="section theme-dark" aria-labelledby="numeros-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Em números</p>
            <h2 id="numeros-title" className="h2">Resultados que falam por nós</h2>
          </div>
          <div className="stats" data-reveal>
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <span className="stat__num"><Counter value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} /></span>
                <p>{s.label}</p>
              </div>
            ))}
          </div>
          <p className="demo-note">Números fictícios, apenas para demonstração.</p>
        </div>
      </section>

      {/* ---------- DEPOIMENTOS ---------- */}
      <section id="depoimentos" className="section theme-light" aria-labelledby="depo-title">
        <div className="container">
          <div className="section-head section-head--center" data-reveal>
            <p className="eyebrow">Depoimentos</p>
            <h2 id="depo-title" className="h2">Quem chamou, recomenda</h2>
          </div>
          <div data-reveal><Testimonials items={testimonials} /></div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="section theme-white" aria-labelledby="faq-title">
        <div className="container faq-wrap">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Perguntas frequentes</p>
            <h2 id="faq-title" className="h2">Dúvidas sobre instalação e manutenção</h2>
            <p className="lead">Não achou sua pergunta? Fale com um técnico pelo WhatsApp.</p>
            <a href={whatsappLink("Olá! Tenho uma dúvida sobre ar-condicionado.")} className="btn btn--dark" target="_blank" rel="noopener noreferrer">Perguntar no WhatsApp</a>
          </div>
          <Faq items={homeFaq} />
        </div>
      </section>

      {/* ---------- CONTATO ---------- */}
      <section id="contato" className="section theme-dark" aria-labelledby="contato-title">
        <div className="container contact-grid">
          <div data-reveal>
            <p className="eyebrow">Orçamento</p>
            <h2 id="contato-title" className="h2">Peça seu orçamento de ar-condicionado e refrigeração</h2>
            <p className="lead">Preencha o formulário e um técnico responde no WhatsApp. Atendemos Salvador e Região Metropolitana.</p>
            <ul className="contact-list">
              <li><span>WhatsApp</span><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">{company.phoneDisplay}</a></li>
              <li><span>E-mail</span><a href={`mailto:${company.email}`}>{company.email}</a></li>
              <li><span>Horário</span>{company.hours.map((h) => `${h.days}: ${h.time}`).join(" · ")}</li>
            </ul>
          </div>
          <div data-reveal style={{ ["--d" as string]: "0.1s" }}>
            <ContactForm idPrefix="home" />
          </div>
        </div>
      </section>
    </>
  );
}
