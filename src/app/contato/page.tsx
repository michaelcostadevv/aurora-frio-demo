// Página de contato — formulário completo, endereço e horários (fictícios) e imagem de fundo.
import Breadcrumb from "@/components/Breadcrumb";
import ContactForm from "@/components/ContactForm";
import Picture from "@/components/Picture";
import { company, whatsappLink } from "@/data/demo";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contato e Orçamento | Aurora Frio Salvador",
  description: "Peça orçamento de instalação ou manutenção de ar-condicionado, freezer e câmara fria em Salvador. WhatsApp, e-mail e plantão 24h.",
  path: "/contato",
});

export default function ContactPage() {
  return (
    <section className="page-hero contact-page" aria-labelledby="contato-h1">
      <div className="media contact-page__bg">
        <Picture name="imagem-sobre" alt="" className="media__poster" priority />
      </div>
      <div className="page-hero__shade contact-page__shade" aria-hidden="true" />
      <div className="container contact-grid">
        <div>
          <Breadcrumb items={[{ name: "Contato", path: "/contato" }]} />
          <p className="eyebrow">Contato</p>
          <h1 id="contato-h1" className="h1">Fale com um técnico de refrigeração em Salvador</h1>
          <p className="lead">Conte o que precisa e receba o orçamento pelo WhatsApp. Para emergências, chame direto no plantão 24h.</p>
          <ul className="contact-list">
            <li><span>WhatsApp e telefone</span><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">{company.phoneDisplay}</a></li>
            <li><span>E-mail</span><a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li>
              <span>Endereço</span>
              <address>{company.address.street}<br />{company.address.district}, {company.address.city} — {company.address.state}, CEP {company.address.postalCode}</address>
            </li>
            <li><span>Horários</span>{company.hours.map((h) => <div key={h.days}><strong>{h.days}:</strong> {h.time}</div>)}</li>
            <li><span>Área de atendimento</span>{company.serviceArea.slice(0, 4).join(", ")} e bairros de Salvador</li>
          </ul>
          <p className="demo-note">Endereço, telefone e e-mail fictícios (demonstração).</p>
        </div>
        <div id="orcamento" className="contact-page__form">
          <h2 className="h3">Solicitar orçamento</h2>
          <ContactForm idPrefix="contato" />
        </div>
      </div>
    </section>
  );
}
