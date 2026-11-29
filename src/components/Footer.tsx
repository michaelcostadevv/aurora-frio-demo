// Rodapé com vídeo de fundo (A9, decorativo), contatos, horários, links e aviso de demonstração.
import Link from "next/link";
import { company, services, whatsappLink } from "@/data/demo";
import LazyVideo from "./LazyVideo";

export default function Footer() {
  return (
    <footer className="site-footer theme-dark">
      <LazyVideo name="fundo-ar" alt="" className="bg-video bg-video--footer" sizes="100vw" />
      <div className="container site-footer__grid">
        <div>
          <p className="logo logo--footer">Aurora<b>Frio</b></p>
          <p className="muted">{company.slogan}. Instalação, manutenção e plantão 24h.</p>
          <p className="demo-flag">Site de demonstração — empresa fictícia.</p>
        </div>
        <div>
          <h2 className="footer-title">Contato</h2>
          <address>
            <p><a href={`tel:${company.phoneE164}`}>{company.phoneDisplay}</a></p>
            <p><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp {company.phoneDisplay}</a></p>
            <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
            <p>{company.address.street}<br />{company.address.district}, {company.address.city} — {company.address.state}</p>
          </address>
        </div>
        <div>
          <h2 className="footer-title">Horário de atendimento</h2>
          <ul className="plain">
            {company.hours.map((h) => (
              <li key={h.days}><strong>{h.days}:</strong> {h.time}</li>
            ))}
          </ul>
        </div>
        <nav aria-label="Serviços">
          <h2 className="footer-title">Serviços</h2>
          <ul className="plain">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/servicos/${s.slug}`}>{s.name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Institucional">
          <h2 className="footer-title">Empresa</h2>
          <ul className="plain">
            <li><Link href="/sobre">Sobre a Aurora Frio</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/contato">Contato e orçamento</Link></li>
            <li><Link href="/privacidade">Política de privacidade</Link></li>
          </ul>
          <ul className="social" aria-label="Redes sociais (fictícias)">
            <li><a href={company.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href={company.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><a href={company.social.youtube} target="_blank" rel="noopener noreferrer">YouTube</a></li>
          </ul>
        </nav>
      </div>
      <div className="container site-footer__base">
        <p>© {new Date().getFullYear()} {company.name} · CNPJ {company.cnpj}</p>
        <p><strong>Aviso:</strong> este é um site de demonstração. Empresa, contatos, números, depoimentos e certificações são fictícios.</p>
      </div>
    </footer>
  );
}
