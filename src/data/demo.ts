/* =====================================================================
 * ⚠️  DADOS DE DEMONSTRAÇÃO — EMPRESA FICTÍCIA
 * ---------------------------------------------------------------------
 * Tudo neste arquivo é inventado para fins de demonstração: nome da
 * empresa, endereço, telefones, e-mail, CNPJ, números, depoimentos,
 * nomes de clientes, certificações, avaliações, linha do tempo e posts.
 * Para usar com um cliente real, troque (ou apague) os valores abaixo.
 * Nenhum outro arquivo do projeto contém dados da empresa.
 * ===================================================================== */

export const DEMO = true; // usado para exibir o aviso "Site de demonstração"

/* ---------- Empresa (fictícia) ---------- */
export const company = {
  name: "Aurora Frio Climatização",
  shortName: "Aurora Frio",
  slogan: "Refrigeração e climatização em Salvador",
  // URL pública do site. Troque pelo domínio real (ou defina NEXT_PUBLIC_SITE_URL na Vercel).
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://aurora-frio-demo.vercel.app").replace(/\/$/, ""),
  phoneDisplay: "(71) 90000-0000",
  phoneE164: "+5571900000000",
  whatsapp: "5571900000000",
  whatsappMessage: "Olá! Vim pelo site da Aurora Frio e quero um orçamento.",
  email: "contato@auroracdemo.com.br",
  address: {
    street: "Rua Exemplo da Brisa, 123 — Sala 4",
    district: "Pituba",
    city: "Salvador",
    state: "BA",
    postalCode: "41800-000",
    country: "BR",
  },
  geo: { lat: -12.9965, lng: -38.4555 },
  hours: [
    { days: "Segunda a sexta", time: "7h às 19h", schema: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "19:00" } },
    { days: "Sábado", time: "8h às 14h", schema: { days: ["Saturday"], opens: "08:00", closes: "14:00" } },
    { days: "Emergência", time: "24 horas, todos os dias", schema: null },
  ],
  serviceArea: [
    "Salvador", "Lauro de Freitas", "Camaçari", "Simões Filho",
    "Pituba", "Barra", "Itaigara", "Caminho das Árvores", "Stella Maris", "Rio Vermelho",
  ],
  foundedYear: 2014,
  cnpj: "00.000.000/0001-00 (fictício)",
  social: {
    instagram: "https://instagram.com/aurorafrio.demo",
    facebook: "https://facebook.com/aurorafrio.demo",
    youtube: "https://youtube.com/@aurorafrio.demo",
  },
} as const;

export const whatsappLink = (msg: string = company.whatsappMessage) =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(msg)}`;

/* ---------- Números (fictícios) ---------- */
export const stats = [
  { value: 5000, prefix: "+", suffix: "", decimals: 0, label: "equipamentos instalados" },
  { value: 12, prefix: "", suffix: " anos", decimals: 0, label: "de experiência em Salvador" },
  { value: 4.9, prefix: "", suffix: "", decimals: 1, label: "de avaliação média" },
  { value: 98, prefix: "", suffix: "%", decimals: 0, label: "de clientes satisfeitos" },
];

/* ---------- Avaliação agregada (fictícia) ---------- */
export const rating = { value: 4.9, count: 327 };

/* ---------- Depoimentos (fictícios) ---------- */
export const testimonials = [
  {
    name: "Mariana C.",
    role: "Cliente residencial · Pituba",
    rating: 5,
    text: "Instalaram dois splits no apartamento em uma manhã. Chegaram no horário, protegeram os móveis e deixaram tudo limpo. A garantia veio por escrito no mesmo dia.",
  },
  {
    name: "Restaurante Sabor do Porto (fictício)",
    role: "Cliente comercial · Comércio",
    rating: 5,
    text: "Nossa câmara fria parou numa sexta à noite. A equipe de emergência chegou em menos de duas horas e salvou o estoque. Hoje temos contrato de manutenção preventiva.",
  },
  {
    name: "Carlos A.",
    role: "Mercado de bairro · Itapuã",
    rating: 5,
    text: "Fizeram a manutenção de seis freezers expositores e o consumo de energia caiu de forma visível na conta seguinte. Atendimento técnico e muito transparente.",
  },
];

/* ---------- Certificações (fictícias) ---------- */
export const certifications = [
  "Técnicos com NR-10 e NR-35 (demonstração)",
  "Certificado de manuseio de fluidos refrigerantes (demonstração)",
  "Credenciamento de fabricantes de split inverter (demonstração)",
  "Programa interno de boas práticas PMOC (demonstração)",
];

export const differentials = [
  { title: "Técnicos uniformizados", text: "Equipe identificada, com crachá e equipamento de proteção em todas as visitas." },
  { title: "Peças originais", text: "Usamos peças e gás refrigerante com procedência e nota de compra." },
  { title: "Nota fiscal", text: "Todo serviço sai com nota fiscal e descrição detalhada do que foi feito." },
  { title: "Garantia escrita", text: "Garantia por escrito em instalação, manutenção e peças substituídas." },
];

/* ---------- Linha do tempo (fictícia) ---------- */
export const timeline = [
  { year: "2014", title: "O começo", text: "Dois técnicos e um furgão atendendo residências na Pituba e no Rio Vermelho." },
  { year: "2017", title: "Refrigeração comercial", text: "Primeiros contratos com padarias, mercados e restaurantes: freezers e geladeiras comerciais." },
  { year: "2020", title: "Câmaras frias", text: "Equipe dedicada a projeto, instalação e manutenção de câmaras frias modulares." },
  { year: "2023", title: "Plantão 24h", text: "Atendimento de emergência todos os dias, com técnicos de plantão em Salvador e região." },
  { year: "2026", title: "+5.000 equipamentos", text: "Mais de cinco mil equipamentos instalados e uma base fiel de clientes residenciais e empresas." },
];

export const mission = "Manter casas e negócios de Salvador na temperatura certa, com serviço técnico honesto, limpo e garantido.";
export const values = [
  { title: "Transparência", text: "Orçamento claro antes de começar, sem surpresa no final." },
  { title: "Capricho", text: "Acabamento limpo, tubulação bem isolada e ambiente organizado." },
  { title: "Pontualidade", text: "Horário marcado é horário cumprido." },
  { title: "Segurança", text: "Normas técnicas, EPI e descarte correto de gás e peças." },
];

/* ---------- FAQ da home (texto de demonstração) ---------- */
export const homeFaq = [
  {
    q: "Quanto tempo leva uma instalação de ar-condicionado split?",
    a: "Uma instalação padrão de split até 12.000 BTUs leva de 2 a 4 horas. Instalações com tubulação longa, furação em concreto ou andaimes podem levar o dia todo; informamos o prazo no orçamento.",
  },
  {
    q: "A manutenção evita perda de desempenho do aparelho?",
    a: "Sim. Filtros sujos, serpentinas obstruídas e falta de gás fazem o aparelho trabalhar mais para gelar menos. A manutenção preventiva recupera a eficiência, reduz o consumo de energia e prolonga a vida útil do equipamento.",
  },
  {
    q: "Com que frequência devo limpar o filtro do ar-condicionado?",
    a: "Em uso residencial, a cada 15 a 30 dias. Em ambientes comerciais ou com muita poeira, a cada 15 dias. A higienização completa (serpentina, bandeja e turbina) é recomendada a cada 6 meses.",
  },
  {
    q: "O serviço tem garantia?",
    a: "Sim. Toda instalação e manutenção sai com garantia por escrito e nota fiscal. Os prazos variam conforme o serviço e as peças utilizadas e constam no orçamento.",
  },
  {
    q: "Vocês atendem freezers e geladeiras comerciais?",
    a: "Atendemos freezers horizontais e verticais, expositores de porta de vidro, balcões refrigerados, geladeiras comerciais e câmaras frias, com manutenção preventiva e corretiva.",
  },
  {
    q: "Quais são as formas de pagamento?",
    a: "Pix, cartão de débito e crédito (parcelamento conforme o valor) e boleto para empresas com contrato. Tudo com nota fiscal.",
  },
];

/* ---------- Serviços ---------- */
export type Service = {
  slug: string;
  name: string; // nome curto (cards e menus)
  h1: string;
  metaTitle: string; // ≤ 60 caracteres
  metaDescription: string; // ≤ 155 caracteres
  short: string; // 2–3 linhas para o card
  video: string; // nome-base em /public/video
  poster: string; // /public/images/posters
  posterAlt: string;
  intro: string[];
  included: string[];
  steps: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  related: string[]; // slugs
  serviceType: string; // schema.org Service.serviceType
};

export const services: Service[] = [
  {
    slug: "instalacao-ar-condicionado",
    name: "Instalação de ar-condicionado",
    h1: "Instalação de ar-condicionado split e janela em Salvador",
    metaTitle: "Instalação de Split em Salvador | Aurora Frio",
    metaDescription: "Instalação de ar-condicionado split e janela em Salvador com técnicos certificados, nota fiscal e garantia escrita. Peça seu orçamento.",
    short: "Instalação de split hi-wall, piso-teto e janela com suporte, tubulação isolada, vácuo e teste de funcionamento.",
    video: "instalacao-scroll",
    poster: "instalacao-scroll",
    posterAlt: "Unidade interna de ar-condicionado split branca fixada em suporte na parede, com luz azul de funcionamento acesa",
    intro: [
      "A instalação define quanto o seu ar-condicionado vai durar e quanto ele vai gastar de energia. Um split mal instalado perde gás, pinga dentro de casa e trabalha forçado desde o primeiro dia.",
      "Na Aurora Frio, a instalação de split segue o manual do fabricante: suporte nivelado, tubulação de cobre com isolamento térmico, vácuo no sistema, dreno com caimento correto e teste de pressão antes de ligar.",
    ],
    included: [
      "Visita técnica e dimensionamento de BTUs para o ambiente",
      "Fixação do suporte da condensadora e da evaporadora",
      "Tubulação de cobre com isolamento e acabamento",
      "Vácuo no sistema e teste de estanqueidade",
      "Instalação do dreno e da parte elétrica dedicada",
      "Teste de funcionamento, orientação de uso e garantia escrita",
    ],
    steps: [
      { title: "Orçamento", text: "Você envia fotos do ambiente pelo WhatsApp e recebe o orçamento detalhado." },
      { title: "Visita técnica", text: "Conferimos parede, distância da condensadora e ponto elétrico." },
      { title: "Instalação", text: "Montagem completa com proteção dos móveis e limpeza no final." },
      { title: "Teste e garantia", text: "Aparelho ligado, temperatura medida e garantia entregue por escrito." },
    ],
    faq: [
      { q: "Preciso comprar a tubulação de cobre?", a: "Não. Levamos o kit de instalação completo e ele já entra no orçamento, com metragem informada antes do serviço." },
      { q: "Vocês fazem a infraestrutura em obra?", a: "Sim. Fazemos a pré-instalação (tubulação embutida e dreno) durante a obra para que o aparelho seja só conectado depois." },
      { q: "Qual BTU devo comprar?", a: "Depende da área, da insolação e do número de pessoas. Na visita técnica calculamos a carga térmica e indicamos a potência certa." },
    ],
    related: ["manutencao-ar-condicionado", "higienizacao-ar-condicionado", "recarga-gas-ar-condicionado"],
    serviceType: "Instalação de ar-condicionado",
  },
  {
    slug: "manutencao-ar-condicionado",
    name: "Manutenção de ar-condicionado",
    h1: "Manutenção de ar-condicionado preventiva e corretiva em Salvador",
    metaTitle: "Manutenção de Ar-Condicionado em Salvador",
    metaDescription: "Manutenção preventiva e corretiva de ar-condicionado em Salvador. Diagnóstico, peças originais e garantia escrita. Agende pelo WhatsApp.",
    short: "Preventiva e corretiva para split, janela e piso-teto: diagnóstico, limpeza técnica, medições e troca de peças.",
    video: "manutencao",
    poster: "manutencao",
    posterAlt: "Mãos de técnico com luvas limpando o filtro de um ar-condicionado split branco com escova macia",
    intro: [
      "O calor de Salvador faz o ar-condicionado trabalhar quase o ano inteiro. Sem manutenção, o aparelho acumula sujeira, perde rendimento e passa a consumir mais energia para entregar menos frio.",
      "A manutenção preventiva da Aurora Frio mede pressão, corrente e temperatura, limpa os componentes e identifica desgastes antes que virem defeito. Na corretiva, fazemos o diagnóstico e trocamos apenas o que é necessário.",
    ],
    included: [
      "Limpeza de filtros, serpentina e bandeja de dreno",
      "Medição de pressão do gás, corrente elétrica e temperatura de insuflamento",
      "Verificação de capacitor, placa, sensores e conexões",
      "Desobstrução do dreno e teste de vazamento de água",
      "Relatório do estado do equipamento",
      "Plano de manutenção (PMOC) para empresas",
    ],
    steps: [
      { title: "Agendamento", text: "Escolha o melhor dia e horário pelo WhatsApp." },
      { title: "Diagnóstico", text: "Medições e inspeção completa do aparelho." },
      { title: "Execução", text: "Limpeza técnica e correções aprovadas por você." },
      { title: "Relatório", text: "Você recebe o relatório, a nota fiscal e a garantia." },
    ],
    faq: [
      { q: "Qual a diferença entre preventiva e corretiva?", a: "A preventiva é feita com o aparelho funcionando, para evitar defeitos. A corretiva acontece quando já existe um problema, como não gelar, pingar ou não ligar." },
      { q: "De quanto em quanto tempo fazer a preventiva?", a: "Para uso residencial, a cada 6 meses. Para comércios e escritórios, de 3 em 3 meses ou conforme o PMOC." },
      { q: "Meu ar-condicionado está pingando. É manutenção?", a: "Normalmente é dreno entupido ou instalação sem caimento. Resolvemos na manutenção corretiva." },
    ],
    related: ["higienizacao-ar-condicionado", "recarga-gas-ar-condicionado", "instalacao-ar-condicionado"],
    serviceType: "Manutenção de ar-condicionado",
  },
  {
    slug: "higienizacao-ar-condicionado",
    name: "Higienização de ar-condicionado",
    h1: "Higienização de ar-condicionado em Salvador",
    metaTitle: "Higienização de Ar-Condicionado | Aurora Frio",
    metaDescription: "Higienização completa de ar-condicionado em Salvador: serpentina, turbina e bandeja sem fungos e bactérias. Ar mais limpo. Agende agora.",
    short: "Limpeza profunda de serpentina, turbina e bandeja com produtos bactericidas, para um ar mais limpo e sem cheiro.",
    video: "manutencao",
    poster: "manutencao",
    posterAlt: "Técnico com luvas fazendo a higienização do filtro de um ar-condicionado split",
    intro: [
      "Mau cheiro, espirros e alergia ao ligar o ar são sinais de fungos e bactérias na serpentina e na turbina. A limpeza do filtro sozinha não resolve: a sujeira fica nas partes internas.",
      "A higienização da Aurora Frio desmonta a evaporadora, protege a parede com bolsa coletora e lava serpentina, turbina e bandeja com produtos próprios para ar-condicionado.",
    ],
    included: [
      "Desmontagem da carenagem e do filtro",
      "Bolsa coletora para proteger parede e piso",
      "Lavagem da serpentina e da turbina com bactericida",
      "Limpeza e desinfecção da bandeja e do dreno",
      "Limpeza da condensadora (unidade externa)",
      "Teste de funcionamento após a montagem",
    ],
    steps: [
      { title: "Agendamento", text: "Informe quantos aparelhos e os BTUs." },
      { title: "Proteção", text: "Isolamos a área com bolsa coletora." },
      { title: "Higienização", text: "Lavagem completa das partes internas." },
      { title: "Teste", text: "Montagem, teste e orientação de uso." },
    ],
    faq: [
      { q: "Quanto tempo leva a higienização?", a: "Cerca de 1 hora por aparelho de até 12.000 BTUs." },
      { q: "Suja a casa?", a: "Não. Usamos bolsa coletora e protegemos o piso e os móveis." },
      { q: "Com que frequência higienizar?", a: "A cada 6 meses em residências e a cada 3 meses em ambientes comerciais ou com muitas pessoas." },
    ],
    related: ["manutencao-ar-condicionado", "instalacao-ar-condicionado", "recarga-gas-ar-condicionado"],
    serviceType: "Higienização de ar-condicionado",
  },
  {
    slug: "recarga-gas-ar-condicionado",
    name: "Recarga de gás",
    h1: "Recarga de gás de ar-condicionado em Salvador",
    metaTitle: "Recarga de Gás de Ar-Condicionado em Salvador",
    metaDescription: "Recarga de gás R-410A, R-32 e R-22 com teste de vazamento e solda em Salvador. Seu ar gelando de novo, com garantia. Peça orçamento.",
    short: "Localização e correção do vazamento, vácuo e carga de gás na medida certa (R-410A, R-32, R-22).",
    video: "corte-interno-scroll",
    poster: "corte-interno-scroll",
    posterAlt: "Vista em corte de um ar-condicionado split mostrando a serpentina do evaporador e partículas de ar frio azul",
    intro: [
      "Ar-condicionado não consome gás. Se ele está gelando pouco por falta de gás, existe um vazamento — e só completar a carga é dinheiro jogado fora.",
      "Na recarga de gás da Aurora Frio, primeiro localizamos e corrigimos o vazamento, depois fazemos vácuo e a carga com balança, na quantidade indicada pelo fabricante.",
    ],
    included: [
      "Teste de vazamento com nitrogênio e detector",
      "Solda ou troca de conexões com defeito",
      "Vácuo no sistema",
      "Carga de gás com balança de precisão",
      "Medição de pressão e temperatura após a carga",
      "Garantia escrita do serviço",
    ],
    steps: [
      { title: "Diagnóstico", text: "Confirmamos se o problema é mesmo gás." },
      { title: "Vazamento", text: "Localizamos e corrigimos o ponto de fuga." },
      { title: "Vácuo e carga", text: "Sistema limpo e carregado na medida certa." },
      { title: "Teste", text: "Medição final e garantia entregue." },
    ],
    faq: [
      { q: "Como saber se falta gás?", a: "O aparelho liga, a ventilação funciona, mas o ar sai pouco frio e pode formar gelo na tubulação. Confirmamos com manômetro." },
      { q: "Qual gás o meu aparelho usa?", a: "A etiqueta da condensadora informa. Os mais comuns hoje são R-410A e R-32; aparelhos antigos usam R-22." },
      { q: "A recarga tem garantia?", a: "Sim, desde que o vazamento tenha sido corrigido por nós. O prazo consta no orçamento." },
    ],
    related: ["manutencao-ar-condicionado", "instalacao-ar-condicionado", "atendimento-emergencia"],
    serviceType: "Recarga de gás refrigerante",
  },
  {
    slug: "manutencao-freezer",
    name: "Manutenção de freezer",
    h1: "Manutenção de freezer comercial em Salvador",
    metaTitle: "Manutenção de Freezer Comercial em Salvador",
    metaDescription: "Manutenção de freezer horizontal, vertical e expositor em Salvador. Diagnóstico rápido, peças originais e garantia. Chame no WhatsApp.",
    short: "Freezers horizontais, verticais e expositores de porta de vidro: diagnóstico, troca de peças e preventiva.",
    video: "freezer",
    poster: "freezer",
    posterAlt: "Freezer comercial de porta de vidro com luz interna branca e gelo na superfície do vidro",
    intro: [
      "Freezer parado é estoque em risco. Em mercados, padarias, sorveterias e restaurantes, cada hora sem refrigeração pode significar prejuízo.",
      "Fazemos a manutenção de freezer comercial com diagnóstico no local: compressor, termostato, ventiladores, borrachas de vedação, gás e parte elétrica.",
    ],
    included: [
      "Diagnóstico de compressor, relé e protetor térmico",
      "Troca de termostato, controlador e sensores",
      "Substituição de borrachas de vedação das portas",
      "Limpeza do condensador e dos ventiladores",
      "Correção de vazamento e carga de gás",
      "Plano preventivo para empresas",
    ],
    steps: [
      { title: "Chamado", text: "Informe o modelo e o defeito pelo WhatsApp." },
      { title: "Diagnóstico", text: "Testes no local para encontrar a causa." },
      { title: "Reparo", text: "Troca de peças aprovada por você." },
      { title: "Acompanhamento", text: "Temperatura monitorada antes de liberar." },
    ],
    faq: [
      { q: "Vocês atendem no mesmo dia?", a: "Para estabelecimentos comerciais, priorizamos o atendimento no mesmo dia, conforme a agenda e a região." },
      { q: "Atendem freezer doméstico?", a: "Nosso foco é refrigeração comercial, mas atendemos freezers domésticos conforme disponibilidade." },
      { q: "O que fazer enquanto o técnico não chega?", a: "Mantenha a porta fechada e, se possível, transfira os produtos mais sensíveis para outro equipamento." },
    ],
    related: ["manutencao-geladeira-comercial", "camara-fria", "atendimento-emergencia"],
    serviceType: "Manutenção de freezer comercial",
  },
  {
    slug: "manutencao-geladeira-comercial",
    name: "Geladeira comercial",
    h1: "Manutenção de geladeira comercial em Salvador",
    metaTitle: "Manutenção de Geladeira Comercial | Salvador",
    metaDescription: "Conserto e manutenção de geladeira comercial, balcão refrigerado e expositor em Salvador. Atendimento rápido e garantia escrita.",
    short: "Geladeiras de bar, balcões refrigerados e expositores de bebidas: conserto, preventiva e regulagem de temperatura.",
    video: "freezer",
    poster: "freezer",
    posterAlt: "Expositor refrigerado comercial com porta de vidro iluminada em ambiente de loja",
    intro: [
      "Geladeiras e expositores comerciais trabalham com a porta abrindo o dia inteiro. Isso desgasta vedação, ventiladores e compressor muito mais rápido do que em casa.",
      "A Aurora Frio faz a manutenção de geladeira comercial com foco em manter a temperatura estável, reduzir o consumo de energia e evitar paradas no horário de movimento.",
    ],
    included: [
      "Regulagem de temperatura e controlador",
      "Troca de borrachas, dobradiças e molas de porta",
      "Limpeza de condensador e evaporador",
      "Troca de ventiladores e iluminação interna",
      "Correção de vazamento e carga de gás",
      "Relatório para vigilância sanitária (quando necessário)",
    ],
    steps: [
      { title: "Chamado", text: "Envie foto da etiqueta do equipamento." },
      { title: "Visita", text: "Diagnóstico completo no local." },
      { title: "Conserto", text: "Peças originais e serviço limpo." },
      { title: "Garantia", text: "Nota fiscal e garantia por escrito." },
    ],
    faq: [
      { q: "A geladeira está suando por fora. É normal?", a: "Pouca condensação em dias úmidos é normal. Muita água indica vedação com defeito ou temperatura desregulada." },
      { q: "Fazem contrato mensal?", a: "Sim. Oferecemos contratos de manutenção preventiva para comércios com vários equipamentos." },
      { q: "Atendem fora do horário comercial?", a: "Sim, pelo atendimento de emergência 24 horas." },
    ],
    related: ["manutencao-freezer", "camara-fria", "refrigeracao-industrial"],
    serviceType: "Manutenção de geladeira comercial",
  },
  {
    slug: "camara-fria",
    name: "Câmara fria",
    h1: "Instalação e manutenção de câmara fria em Salvador",
    metaTitle: "Câmara Fria em Salvador: Instalação e Manutenção",
    metaDescription: "Projeto, instalação e manutenção de câmaras frias modulares em Salvador para restaurantes, mercados e indústrias. Solicite seu orçamento.",
    short: "Projeto, montagem de painéis isolantes, unidade condensadora e manutenção de câmaras de resfriados e congelados.",
    video: "camara-fria",
    poster: "camara-fria",
    posterAlt: "Interior de câmara fria modular com painéis brancos isolados e evaporador no teto com luz azul",
    intro: [
      "Câmaras frias guardam o estoque mais valioso de restaurantes, açougues, mercados e indústrias de alimentos. Precisam de projeto correto e manutenção constante.",
      "A Aurora Frio dimensiona a carga térmica, monta os painéis isolantes, instala evaporador e unidade condensadora e acompanha a câmara com manutenção preventiva.",
    ],
    included: [
      "Cálculo de carga térmica e projeto",
      "Montagem de painéis isolantes e porta frigorífica",
      "Instalação de evaporador e unidade condensadora",
      "Controlador digital com alarme de temperatura",
      "Manutenção preventiva e corretiva",
      "Atendimento de emergência 24 horas",
    ],
    steps: [
      { title: "Levantamento", text: "Produto, volume e temperatura desejada." },
      { title: "Projeto", text: "Dimensionamento e proposta técnica." },
      { title: "Montagem", text: "Painéis, porta e sistema de refrigeração." },
      { title: "Partida", text: "Pull-down monitorado e treinamento." },
    ],
    faq: [
      { q: "Qual a diferença entre câmara de resfriados e de congelados?", a: "Resfriados trabalham entre 0 °C e 10 °C; congelados chegam a −18 °C ou menos. Painéis e equipamentos são diferentes para cada caso." },
      { q: "Vocês reformam câmaras antigas?", a: "Sim. Trocamos painéis, portas, evaporadores e condensadoras e modernizamos o controle." },
      { q: "Quanto tempo leva a instalação?", a: "Câmaras modulares pequenas são montadas em poucos dias; o prazo exato depende do projeto." },
    ],
    related: ["refrigeracao-industrial", "manutencao-freezer", "atendimento-emergencia"],
    serviceType: "Câmara fria",
  },
  {
    slug: "refrigeracao-industrial",
    name: "Refrigeração industrial",
    h1: "Refrigeração industrial e comercial em Salvador",
    metaTitle: "Refrigeração Industrial e Comercial em Salvador",
    metaDescription: "Refrigeração industrial em Salvador: condensadoras, chillers, câmaras e sistemas centrais com manutenção programada. Fale com um técnico.",
    short: "Unidades condensadoras, sistemas centrais e contratos de manutenção programada para indústrias e redes.",
    video: "condensadora",
    poster: "condensadora",
    posterAlt: "Unidade condensadora externa com grande ventilador girando em frente a parede de concreto",
    intro: [
      "Em indústrias, redes de supermercados e centros de distribuição, a refrigeração é parte da operação. Uma falha pode parar a produção ou comprometer toneladas de produto.",
      "Atendemos sistemas de refrigeração industrial e comercial com equipe técnica, cronograma de manutenção programada e relatórios para a gestão.",
    ],
    included: [
      "Manutenção de unidades condensadoras e racks",
      "Sistemas de climatização central e VRF",
      "Inspeção termográfica e análise de vibração",
      "Plano de manutenção programada com relatórios",
      "Gestão de PMOC",
      "Equipe de plantão para paradas críticas",
    ],
    steps: [
      { title: "Visita técnica", text: "Levantamento dos equipamentos e da operação." },
      { title: "Plano", text: "Cronograma de manutenção e indicadores." },
      { title: "Execução", text: "Equipe dedicada e relatórios a cada visita." },
      { title: "Acompanhamento", text: "Reuniões periódicas e melhoria contínua." },
    ],
    faq: [
      { q: "Vocês emitem PMOC?", a: "Sim. Elaboramos e executamos o Plano de Manutenção, Operação e Controle com responsável técnico." },
      { q: "Atendem fora de Salvador?", a: "Atendemos a Região Metropolitana; outras cidades sob consulta." },
      { q: "Como funciona o contrato?", a: "Definimos a periodicidade, o escopo e o tempo de resposta para emergências em uma proposta personalizada." },
    ],
    related: ["camara-fria", "manutencao-ar-condicionado", "atendimento-emergencia"],
    serviceType: "Refrigeração industrial",
  },
  {
    slug: "atendimento-emergencia",
    name: "Atendimento de emergência",
    h1: "Técnico de refrigeração 24 horas em Salvador",
    metaTitle: "Técnico de Refrigeração 24h em Salvador",
    metaDescription: "Atendimento de emergência em refrigeração 24h em Salvador: ar-condicionado, freezer e câmara fria parados. Chame agora no WhatsApp.",
    short: "Plantão 24 horas para câmaras frias, freezers e ar-condicionado parados em comércios, clínicas e residências.",
    video: "emergencia",
    poster: "emergencia",
    posterAlt: "Fachada de prédio à noite com ar-condicionado split emitindo suave luz azul",
    intro: [
      "Equipamento de refrigeração não escolhe hora para parar. Quando a câmara fria desliga de madrugada ou o ar de uma clínica para no meio do expediente, cada minuto conta.",
      "O plantão da Aurora Frio funciona 24 horas, todos os dias. Você chama pelo WhatsApp, recebe a previsão de chegada e um técnico vai até o local com as peças mais comuns no carro.",
    ],
    included: [
      "Atendimento 24 horas, inclusive fins de semana e feriados",
      "Previsão de chegada informada no chamado",
      "Veículo equipado com peças de reposição comuns",
      "Diagnóstico e reparo emergencial",
      "Soluções provisórias para proteger o estoque",
      "Relatório e orçamento do reparo definitivo",
    ],
    steps: [
      { title: "Chamado", text: "WhatsApp ou telefone, a qualquer hora." },
      { title: "Deslocamento", text: "Técnico de plantão a caminho." },
      { title: "Reparo", text: "Diagnóstico e solução no local." },
      { title: "Relatório", text: "Registro do atendimento e próximos passos." },
    ],
    faq: [
      { q: "A emergência tem custo diferente?", a: "Sim, o atendimento fora do horário comercial tem taxa de plantão, informada antes do deslocamento." },
      { q: "Em quanto tempo o técnico chega?", a: "Depende da região e do horário; informamos a previsão no momento do chamado." },
      { q: "Atendem residências na emergência?", a: "Sim, priorizando casos críticos como clínicas, idosos e estoques de alimentos." },
    ],
    related: ["camara-fria", "manutencao-freezer", "manutencao-ar-condicionado"],
    serviceType: "Atendimento de emergência em refrigeração",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/* Cards da home (subconjunto em destaque, na ordem de exibição) */
export const featuredServices = [
  "instalacao-ar-condicionado",
  "manutencao-ar-condicionado",
  "manutencao-freezer",
  "camara-fria",
  "refrigeracao-industrial",
  "atendimento-emergencia",
];

/* Opções do formulário */
export const serviceOptions = services.map((s) => s.name);
export const equipmentOptions = [
  "Split hi-wall",
  "Split piso-teto / cassete",
  "Ar-condicionado de janela",
  "Freezer comercial",
  "Geladeira / expositor comercial",
  "Câmara fria",
  "Sistema industrial / central",
  "Outro",
];

/* ---------- Blog (artigos fictícios de demonstração) ---------- */
export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  date: string;
  readMinutes: number;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: { h2: string; p: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "sinais-que-seu-ar-condicionado-precisa-de-manutencao",
    title: "7 sinais de que seu ar-condicionado precisa de manutenção",
    metaTitle: "7 sinais de que o ar-condicionado precisa de manutenção",
    metaDescription: "Gelando pouco, pingando ou com cheiro ruim? Veja 7 sinais de que o seu ar-condicionado precisa de manutenção e o que fazer.",
    date: "2026-10-14",
    readMinutes: 4,
    excerpt: "Gelando pouco, pingando, com barulho ou mau cheiro: saiba quando chamar um técnico de refrigeração.",
    image: "manutencao",
    imageAlt: "Técnico limpando o filtro de um ar-condicionado split",
    sections: [
      { h2: "1. O ar não gela como antes", p: ["Se o aparelho liga, ventila, mas demora muito para refrescar o ambiente, os suspeitos mais comuns são filtro sujo, serpentina obstruída ou falta de gás por vazamento."] },
      { h2: "2. Água pingando dentro de casa", p: ["Gotejamento na evaporadora costuma ser dreno entupido ou instalação sem caimento. Ignorar pode manchar a parede e danificar móveis."] },
      { h2: "3. Mau cheiro ao ligar", p: ["Cheiro de mofo indica fungos e bactérias nas partes internas. A solução é a higienização completa, não apenas a lavagem do filtro."] },
      { h2: "4. Barulhos diferentes", p: ["Estalos, vibração ou chiado podem ser turbina desbalanceada, peça solta ou problema no compressor. Quanto antes avaliar, mais barato o reparo."] },
      { h2: "5, 6 e 7. Conta de luz alta, gelo na tubulação e liga e desliga sozinho", p: ["São sinais de que o sistema está trabalhando fora do ponto ideal. Uma manutenção preventiva a cada seis meses evita a maioria desses problemas."] },
    ],
  },
  {
    slug: "de-quanto-em-quanto-tempo-limpar-o-filtro-do-ar-condicionado",
    title: "De quanto em quanto tempo limpar o filtro do ar-condicionado?",
    metaTitle: "De quanto em quanto tempo limpar o filtro do ar?",
    metaDescription: "Aprenda a frequência certa e o passo a passo para limpar o filtro do ar-condicionado split em casa, com segurança.",
    date: "2026-10-28",
    readMinutes: 3,
    excerpt: "O passo a passo para limpar o filtro em casa e quando chamar a higienização profissional.",
    image: "instalacao-scroll",
    imageAlt: "Ar-condicionado split branco instalado na parede",
    sections: [
      { h2: "A frequência ideal", p: ["Em residências, limpe o filtro a cada 15 a 30 dias. Em comércios ou locais com poeira, a cada 15 dias."] },
      { h2: "Passo a passo", p: ["Desligue o aparelho da tomada ou do disjuntor, abra a tampa frontal, retire os filtros, lave com água corrente e sabão neutro, deixe secar à sombra e recoloque.", "Nunca use escova dura, água quente ou produtos abrasivos: eles danificam a tela do filtro."] },
      { h2: "Quando chamar um técnico", p: ["A limpeza do filtro não substitui a higienização da serpentina e da turbina, que deve ser feita por um técnico de refrigeração a cada seis meses."] },
    ],
  },
  {
    slug: "inverter-ou-convencional-qual-ar-condicionado-escolher",
    title: "Inverter ou convencional: qual ar-condicionado escolher?",
    metaTitle: "Ar-condicionado inverter ou convencional?",
    metaDescription: "Compare o ar-condicionado inverter e o convencional: consumo, preço, ruído e quando cada um vale a pena no calor de Salvador.",
    date: "2026-11-12",
    readMinutes: 4,
    excerpt: "Consumo, preço e conforto: entenda a diferença antes de comprar seu split.",
    image: "corte-interno-scroll",
    imageAlt: "Vista interna de um ar-condicionado split com serpentina e ventilador",
    sections: [
      { h2: "Como funciona cada tecnologia", p: ["O convencional liga e desliga o compressor para manter a temperatura. O inverter varia a rotação do compressor e trabalha de forma contínua e suave."] },
      { h2: "Consumo de energia", p: ["Em uso prolongado, como no verão de Salvador, o inverter costuma economizar de 40% a 60% de energia em relação ao convencional."] },
      { h2: "Qual escolher", p: ["Se o aparelho fica ligado várias horas por dia, o inverter compensa o investimento. Para uso esporádico, o convencional pode atender bem.", "Em qualquer caso, a instalação correta é o que garante o desempenho prometido pelo fabricante."] },
    ],
  },
];
