// Política de privacidade — MODELO GENÉRICO DE DEMONSTRAÇÃO (revisar com um profissional jurídico antes de usar).
import Breadcrumb from "@/components/Breadcrumb";
import { company } from "@/data/demo";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Política de Privacidade | Aurora Frio",
  description: "Modelo de política de privacidade de demonstração da Aurora Frio: quais dados coletamos, como usamos e seus direitos pela LGPD.",
  path: "/privacidade",
});

export default function PrivacyPage() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ name: "Política de privacidade", path: "/privacidade" }]} />
          <h1 className="h1">Política de privacidade</h1>
          <p className="lead">Modelo genérico de demonstração. Não é um documento jurídico válido.</p>
        </div>
      </header>
      <section className="section theme-white">
        <div className="container prose">
          <p><strong>Aviso:</strong> este texto é um modelo de demonstração para um site fictício. Antes de publicar para um cliente real, adapte-o à operação da empresa e revise com um profissional jurídico.</p>
          <h2>1. Quem somos</h2>
          <p>{company.name} (empresa fictícia), com endereço em {company.address.city} — {company.address.state}, é a responsável pelo tratamento dos dados pessoais coletados neste site, nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>
          <h2>2. Dados que coletamos</h2>
          <ul>
            <li>Dados informados no formulário de orçamento: nome, WhatsApp, bairro, tipo de serviço, tipo de equipamento e mensagem.</li>
            <li>Dados de navegação, como páginas visitadas e tipo de dispositivo, quando houver ferramentas de análise ativas.</li>
          </ul>
          <p>Neste site de demonstração, o formulário não envia nem armazena nenhum dado.</p>
          <h2>3. Como usamos os dados</h2>
          <ul>
            <li>Responder pedidos de orçamento e agendar atendimentos.</li>
            <li>Emitir nota fiscal e garantia dos serviços prestados.</li>
            <li>Melhorar o site e o atendimento.</li>
          </ul>
          <h2>4. Compartilhamento</h2>
          <p>Não vendemos dados pessoais. Podemos compartilhar informações com prestadores de serviço necessários à operação (por exemplo, emissão de notas fiscais) e com autoridades, quando exigido por lei.</p>
          <h2>5. Cookies</h2>
          <p>Podemos usar cookies essenciais para o funcionamento do site e, com o seu consentimento, cookies de medição de audiência.</p>
          <h2>6. Seus direitos</h2>
          <p>Você pode solicitar acesso, correção, anonimização, portabilidade ou exclusão dos seus dados, além de revogar consentimentos, pelo e-mail {company.email}.</p>
          <h2>7. Segurança e retenção</h2>
          <p>Adotamos medidas técnicas e administrativas para proteger os dados e os mantemos apenas pelo tempo necessário às finalidades descritas ou exigido por lei.</p>
          <h2>8. Atualizações</h2>
          <p>Esta política pode ser atualizada. A versão vigente estará sempre nesta página.</p>
          <p className="demo-note">Modelo de demonstração.</p>
        </div>
      </section>
    </>
  );
}
