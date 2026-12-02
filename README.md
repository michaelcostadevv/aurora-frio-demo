# Aurora Frio Climatização — site de demonstração

**Site no ar:** https://michaelcostadevv.github.io/aurora-frio-demo/

Site institucional **de demonstração** de uma empresa **fictícia** de refrigeração e climatização em Salvador (BA). Serve para apresentar a profissionais e empresas do setor como pode ficar o site deles. Toda a parte visual (vídeos e imagens) foi gerada no **Google Flow**. Não há 3D, WebGL nem canvas: o movimento é só 2D (CSS, GSAP e vídeo controlado pelo scroll).

---

## 1. Como instalar e rodar

Requisitos: Node 20 ou mais novo e ffmpeg (este último só para reprocessar mídia).

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:3000
npm run build      # gera o site estático em /out
npm start          # serve a pasta /out (npx serve)
npm run media      # (opcional) reotimiza os vídeos/imagens a partir de flow-originais/
```

## 2. Stack e por quê

| Escolha | Motivo |
|---|---|
| **Next.js 15 (App Router) com `output: "export"`** | Todo o HTML é pré-renderizado no build (SEO sem depender de JS), URLs amigáveis, `sitemap.xml` e `robots.txt` gerados automaticamente e deploy direto na Vercel. |
| **React 19 + TypeScript** | Componentes reaproveitados entre as 9 páginas de serviço, com tipagem dos dados. |
| **GSAP + ScrollTrigger (carregados sob demanda)** | Scrub quadro a quadro dos vídeos de scroll. Ficam fora do bundle inicial: **JS inicial da home = 118 KB gzip** (meta: < 200 KB). |
| **CSS puro** (sem framework) | Controle total do visual e CSS pequeno. |
| **next/font** (Manrope + Space Grotesk) | Fontes auto-hospedadas, com `font-display: swap`. |

## 3. Estrutura de pastas

```
site-refrigeracao-aurora-frio/
├─ src/
│  ├─ app/                    # rotas (App Router)
│  │  ├─ page.tsx             # home
│  │  ├─ servicos/            # índice + [slug] (9 páginas de serviço)
│  │  ├─ sobre/ contato/ privacidade/
│  │  ├─ blog/                # índice + [slug] (3 artigos)
│  │  ├─ not-found.tsx        # 404
│  │  ├─ error.tsx            # 500 (erro em tempo de execução)
│  │  ├─ sitemap.ts robots.ts # SEO automático
│  │  ├─ layout.tsx           # header, footer, fontes, JSON-LD da empresa
│  │  └─ template.tsx         # transição de página (fade + deslize)
│  ├─ components/             # Header, Footer, LazyVideo, ScrollVideo, ServiceCard,
│  │                          # Testimonials, Counter, Faq, ContactForm, MotionRuntime…
│  ├─ data/demo.ts            # ⚠️ TODOS os dados fictícios
│  ├─ lib/seo.ts              # metadata + JSON-LD
│  ├─ lib/media.ts            # regras de autoplay (reduced-motion, economia de dados)
│  └─ styles/globals.css
├─ public/
│  ├─ video/                  # .mp4 (H.264) + .webm (VP9)
│  └─ images/                 # .webp (posters/, imagens de apoio, OG, 404)
├─ flow-originais/            # arquivos baixados do Flow em 1080p/2K (fora do git)
│  ├─ videos/  imagens/
└─ scripts/otimizar-midia.sh  # pipeline ffmpeg (npm run media)
```

## 4. Dados fictícios

Ficam **todos** em [`src/data/demo.ts`](src/data/demo.ts), que tem um aviso no topo. Para usar com um cliente real, troque os valores desse arquivo. Nenhum outro arquivo guarda dados da empresa. A URL do site vem de `NEXT_PUBLIC_SITE_URL` (padrão: `https://aurora-frio-demo.vercel.app`).

## 5. Mídia gerada no Google Flow

Gerada em 29/11/2026 no Google Flow.
- **Vídeos:** Veo 3.1 Lite, 16:9, 8 s, baixados em **1080p (aprimorada)**. O 4K exige upgrade de plano.
- **Imagens:** Nano Banana 2.1, 16:9, baixadas em 2K.
- Os prompts A1–A9 foram usados **exatamente** como no briefing. Os prompts de A10 foram escritos a partir das descrições do briefing.

| ID | Prompt | Arquivos |
|---|---|---|
| A1 | *Cinematic product render, a modern white wall-mounted split air conditioner being installed step by step in a bright minimalist room. Sequence: (1) a metal wall bracket is fixed to the wall, (2) the indoor unit is hung onto the bracket, (3) copper pipes and the cable are connected to the unit, (4) the pipes are sealed with insulation tape, (5) the unit powers on and a soft airflow appears with a blue status light. Slow orbiting camera, soft studio lighting, realistic materials and shadows, clean white and light blue palette, smooth motion, no people, no text, no logos. 16:9.* — 3 clipes encadeados com crossfade (21,8 s) | `public/video/hero.mp4` (2,5 MB), `hero.webm` (2,1 MB), `public/images/hero-poster.webp` |
| A2 | *Cinematic close-up, a white split air conditioner indoor unit being mounted on a wall bracket, step by step: the bracket, the unit placed, the cover snapping shut, the blue status light turning on. Static camera, smooth continuous motion, soft studio lighting, clean white and light blue palette, no people, no text, no logos. 16:9.* | `public/video/instalacao-scroll.mp4` (1,7 MB) / `.webm` (1,5 MB) |
| A3 | *Animated cutaway of a white split air conditioner, the outer shell turns transparent to reveal the evaporator coil and fan, with cold blue air particles flowing out of the front vent. Slow dolly-in, clean white background, soft blue accent light, photorealistic materials, no text, no logos. 16:9.* | `public/video/corte-interno-scroll.mp4` (1,7 MB) / `.webm` (1,6 MB) |
| A4 | *Close-up of a technician's gloved hands cleaning the filter of a white split air conditioner with a soft brush, clean bright room, shallow depth of field, smooth motion, no faces, no logos, no text. 16:9.* | `public/video/manutencao.mp4` / `.webm` |
| A5 | *Slow camera push past a glass-door commercial freezer with white interior light, frost detail on the glass, cold blue ambient light, clean store background, photorealistic, no people, no text, no logos. 16:9.* | `public/video/freezer.mp4` / `.webm` |
| A6 | *Slow dolly through a modern modular cold storage room with insulated white panels, an evaporator fan on the ceiling, soft blue light, clean industrial look, no people, no text, no logos. 16:9.* | `public/video/camara-fria.mp4` / `.webm` |
| A7 | *Slow orbit around an outdoor condenser unit with a large fan spinning, clean concrete wall behind, soft daylight, photorealistic, no people, no text, no logos. 16:9.* | `public/video/condensadora.mp4` / `.webm` |
| A8 | *Night-time exterior of a building with a split air conditioner, a soft blue light glowing from the unit, slow camera push, calm and reassuring mood, no people, no text, no logos. 16:9.* | `public/video/emergencia.mp4` / `.webm` |
| A9 | *Abstract soft cold air flowing in light blue waves over a pale white background, seamless loop, slow motion, very low contrast, no objects, no text, no logos. 16:9.* — ping-pong de 4 s + 4 s para um loop perfeito | `public/video/fundo-ar.mp4` / `.webm` |
| A10 equipe | *Wide editorial photograph inside a clean, bright refrigeration workshop warehouse: three HVAC technicians in matching navy-blue uniforms seen only from behind, organizing copper pipes, a vacuum pump and manifold gauges on a steel workbench; boxed split air conditioner units on tidy shelves. No faces visible, only backs and gloved hands. Soft daylight from high windows, clean white and light blue palette with navy accents, realistic materials, shallow depth of field. No text, no logos, no brand names. 16:9.* | `public/images/imagem-equipe.webp` (+ `-640`) |
| A10 sobre | *Interior of a modern air conditioning and refrigeration store: white split air conditioner indoor units mounted in a neat row on a display wall, a glass-door commercial freezer and two outdoor condenser units on a polished light floor, bright minimalist retail space, soft cool lighting, clean white and light blue palette, photorealistic, wide angle. No people, no text, no logos, no brand names. 16:9.* | `public/images/imagem-sobre.webp` (+ `-640`) |
| A10 OG | *Premium product shot of a modern white wall-mounted split air conditioner placed on the right third of the frame against a smooth light blue gradient wall, a soft blue status light glowing, gentle cold airflow visible from the vent, large clean empty space on the left side for a title, soft studio lighting, photorealistic, crisp details. No people, no text, no logos, no brand names. 16:9.* — recorte de 1200×630 com o nome da empresa aplicado via ffmpeg | `public/images/imagem-og.webp` |
| A10 404 | *A white wall-mounted split air conditioner on a dark wall in a dim room at night, glowing with a soft blue light, faint cold mist drifting from the vent, calm and slightly mysterious mood, deep navy shadows, cinematic lighting, photorealistic. No people, no text, no logos, no brand names. 16:9.* | `public/images/imagem-404.webp` |

Posters (primeiro quadro ou quadro representativo de cada vídeo): `public/images/posters/*.webp`, em 1280 px e 640 px para o `srcset`.

**Pós-produção (`scripts/otimizar-midia.sh`):**
- Tudo em 1280×720, 24 fps e sem áudio.
- MP4 em H.264 com `+faststart`; WebM em VP9.
- Vídeos de scroll: GOP de 2 quadros (~0,08 s), sem B-frames e bitrate fixo, ficando abaixo de 2 MB.
- Loops de cards: trechos de 6 s.

**Observação:** em alguns quadros do hero o Veo desenhou uma pequena marca inventada no aparelho (por exemplo, "BOHO"). O poster usa um quadro sem texto e, com o gradiente por cima, a marca quase não aparece no vídeo. Se quiser eliminá-la por completo, gere de novo o A1.

## 6. Desempenho e acessibilidade (o que foi implementado)

**Desempenho**
- **LCP:** o poster do hero é uma `<img>` WebP com `fetchpriority="high"`. O vídeo só começa a baixar depois do `load` da página.
- **CLS:** largura e altura definidas em todas as imagens e vídeos, mais `aspect-ratio`.
- Vídeos com `preload="none"`. Os dos cards carregam só no hover ou foco (no toque, ao entrar na tela). Os de fundo carregam ao entrar na tela.
- Com `prefers-reduced-motion`, modo de economia de dados ou conexão 2G/3G (Network Information API), os vídeos são trocados pelo poster e o scroll-scrub vira lista com poster.

**Acessibilidade**
- Botão global e acessível de **pausar animações e vídeos**.
- Botão de **som de ventilador** (gerado com Web Audio, sem arquivo), desligado por padrão.
- Cursor com brilho frio só em desktop com mouse.
- Foco visível e link "pular para o conteúdo".
- Menu mobile com `aria-expanded`, que fecha com Esc.
- FAQ com `<details>`, carrossel com controles e pausa, formulário com `aria-invalid` e mensagens associadas.

## 7. Checklist de SEO

- [x] Title único (≤ 60) e description única (≤ 155) em todas as páginas — verificado no build
- [x] Uma única H1 por página e H2/H3 com as palavras-chave
- [x] HTML pré-renderizado (exportação estática)
- [x] Canonical em todas as páginas (`NEXT_PUBLIC_SITE_URL`)
- [x] `sitemap.xml` automático (18 URLs) e `robots.txt`
- [x] Open Graph e Twitter Card com `imagem-og.webp` (1200×630)
- [x] JSON-LD:
  - HVACBusiness, com área de atendimento, horários, AggregateRating e Review marcados como demonstração
  - Service em cada página de serviço
  - FAQPage
  - BreadcrumbList
  - BlogPosting
- [x] Semântica HTML5 e links internos entre serviços e blog
- [ ] **Depois do deploy:**
  - Defina `NEXT_PUBLIC_SITE_URL` com o domínio final e refaça o deploy.
  - No **Google Search Console**: adicione a propriedade, verifique por DNS ou pela tag HTML e envie `https://SEU-DOMINIO/sitemap.xml`.
  - Valide os dados estruturados em https://search.google.com/test/rich-results
  - **Antes de usar com cliente real, remova as avaliações fictícias do JSON-LD.** Avaliação falsa viola as diretrizes do Google.

## 8. Deploy na Vercel

1. Crie um repositório no GitHub e envie o projeto. A pasta `flow-originais/` já está no `.gitignore`.
2. Em vercel.com, escolha **Add New → Project**, importe o repositório e deixe o framework como **Next.js** (detectado sozinho).
3. Em **Environment Variables**, adicione `NEXT_PUBLIC_SITE_URL = https://seu-dominio.com.br`.
4. Clique em **Deploy**. Para usar domínio próprio, vá em **Settings → Domains**.
5. Para fazer pelo terminal: `npx vercel` (preview) e `npx vercel --prod` (produção).

## 9. Tudo o que é fictício (para remover ou trocar depois)

- Nome e marca **Aurora Frio Climatização** (e o logotipo textual)
- Endereço (Rua Exemplo da Brisa, 123 — Pituba), CEP e coordenadas
- Telefone e WhatsApp **(71) 90000-0000**
- E-mail **contato@auroracdemo.com.br**
- CNPJ
- Redes sociais (Instagram, Facebook e YouTube "aurorafrio.demo")
- Horários de atendimento e área de atendimento
- Números: +5.000 equipamentos, 12 anos, 4,9 de avaliação, 98% satisfeitos e 327 avaliações
- Depoimentos e nomes de clientes, incluindo "Restaurante Sabor do Porto"
- Certificações, história, missão, valores e linha do tempo (2014–2026)
- Textos das páginas de serviço (prazos, escopo e garantias são genéricos)
- Os 3 artigos do blog
- Política de privacidade (modelo genérico)
- URL padrão `aurora-frio-demo.vercel.app`
