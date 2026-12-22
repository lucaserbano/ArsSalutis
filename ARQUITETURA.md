# Site da Ars — arquitetura e esqueleto (wireframe)

## Contexto
A Ars (estúdio de branding para médicos, @ars.salutis) lança em jan/2027 e precisa de um site para a etapa de **consideração → primeiro contato** da jornada (portfólio, diferencial "feito por médico", objeções, botão de WhatsApp/agenda). O Lucas vai fazer o design sozinho. Aqui entregamos **só o esqueleto**: documento de arquitetura + wireframe HTML mobile-first em cinza, para ele vestir o design por cima.

Decisões tomadas:
- **Formato:** home + poucas páginas.
- **Fundador:** discreto, mas presente.
- **Preços:** sem preços.
- **Escopo da v1:** portfólio com cases reais + agenda embutida.
- **Tecnologia:** HTML/CSS/JS puro no GitHub Pages, domínio arsbranding.com.br.

Fontes usadas: `~/Downloads/Briefing de marca — Ars.md`, `~/Downloads/ars-jornada-dos-clientes-medicos.json`, `Ars - Arquivos finais da ID visual/`.

---

## 1. Mapa do site
```
/                      Home (página de conversão, rolagem longa)
/portfolio/            Grade de cases
/portfolio/<cliente>/  Página de case (um modelo, replicado)
/sobre/                Manifesto, método detalhado, quem conduz, ética
/agendar/              Agenda embutida (link direto para a bio do Instagram e o WhatsApp)
/privacidade/          Política de privacidade (LGPD; a agenda coleta dados)
/404.html
```

## 2. Navegação (mobile first)
- **Header fixo:** à esquerda a logo simplificada (Ars + louro); à direita o ícone de menu. Some ao rolar para baixo e volta ao rolar para cima.
- **Menu aberto (tela cheia, Pine Teal):** Serviços, Portfólio, Método, Sobre, Dúvidas. Embaixo, o botão principal **"Agendar diagnóstico"**, com Instagram e WhatsApp em texto.
- **Barra de CTA no rodapé da tela (só no mobile):** aparece depois do hero e some quando a seção de contato final entra na tela. Tem "Agendar diagnóstico" e um ícone de WhatsApp. Ela substitui o botão flutuante de WhatsApp genérico.
- **Desktop (≥1024px):** os links ficam em linha no header, com o CTA à direita. A barra inferior não aparece.

## 3. Home — seções em ordem (seguem a jornada)
| # | Seção (id) | Conteúdo | Objetivo |
|---|---|---|---|
| 0 | `hero` | Descritor "Branding na Saúde". Título em Canto: "Sua marca, pensada por quem é da medicina". Subtítulo: estratégia e conteúdo sem você precisar revisar. CTA principal + "Ver portfólio". | Diferencial em 3 segundos |
| 1 | `momento` | "Saindo da residência?" com 3 gatilhos: muitos colegas na mesma situação; perfil parado ou sem saber por onde começar; agência que entrega conteúdo raso que você mesmo revisa. | Identificação |
| 2 | `diferencial` | "Feito por médico" com as 4 mensagens-chave: conteúdo técnico pronto; ética desde o primeiro rascunho; sem promoção forçada; entregas redondas. | Resposta a "qual a diferença de uma agência comum?" |
| 3 | `servicos` | 2 cards principais: (a) Gestão de marca + identidade visual; (b) Estratégia editorial + 9 posts. 1 complementar: Fotografia. Cada card lista os entregáveis, sem preço. **Não incluir edição de vídeo.** | Oferta |
| 4 | `portfolio` | 2 a 3 cases em destaque (imagem, especialidade, 1 linha) e o link "Ver todos". | Prova |
| 5 | `metodo` | 5 etapas: Diagnóstico → Branding 101 → Produção (manual, ID visual, fotos) → Aprovação → Lançamento (site, vídeo de inauguração, primeiros posts). | Reduz incerteza |
| 6 | `quem-conduz` | Bloco curto: foto discreta, "Lucas Erbano, médico (CRM-PR 45.976 · RQE 39.554)", 2 linhas de história e o link para /sobre/. | Prova do "feito por médico" |
| 7 | `etica` | Faixa: "Toda peça segue a Resolução CFM nº 2.336/2023", com o selo circular "Vita brevis, ars longa". | Confiança |
| 8 | `depoimentos` | Começa oculta (`hidden`) e é ativada quando houver depoimentos autorizados. | Prova social |
| 9 | `duvidas` | FAQ em acordeão (`<details>`): Vale investir agora, no começo da carreira? · Preciso revisar o conteúdo? · Qual a diferença de uma agência? · Atendem todo o Brasil? · Quanto tempo leva? · Vocês gravam e editam vídeos? (não). | Objeções |
| 10 | `contato` | CTA final "Agende sua conversa de diagnóstico" com a agenda embutida (Cal.com inline) e um link alternativo de WhatsApp. | Conversão |
| — | `footer` | Logo brasão, "Vita brevis, ars longa", links, Instagram, e-mail, WhatsApp, Curitiba · atende todo o Brasil, responsável técnico (CRM/RQE), privacidade. | — |

## 4. Páginas internas
- **/portfolio/:** grade de 1 coluna no mobile e 2 no desktop. Filtro por especialidade só quando houver mais de 6 cases.
- **Case (modelo):** hero com o mockup principal → ficha (especialidade, cidade, serviços) → contexto e desafio → posicionamento (frase-chave) → identidade visual (logo, paleta, tipografia, estampas) → aplicações e mockups → fotografia → depoimento → próximo case e CTA.
- **/sobre/:** manifesto ("por que a Ars existe"), o que fazemos e o que não fazemos, valores (responsabilidade, excelência, ética médica, transparência), quem conduz (versão estendida), método detalhado, CTA.
- **/agendar/:** título curto, agenda embutida em tela cheia, WhatsApp como alternativa.

## 5. Motion (discreto, premium; tudo respeita `prefers-reduced-motion`)
Recursos que a marca já tem: louro, espiral áurea/φ, meandro, colunas, estátuas (Apolo, Asclépio) e o selo circular.
1. **Intro do hero:** a perna do "A" e o ramo de louro se desenham em traço SVG (`stroke-dashoffset`), as folhas surgem uma a uma e depois o título aparece. Duração ≤1,2 s, sem tela de loading bloqueante.
2. **Títulos em Canto:** revelação linha a linha por máscara (texto subindo de trás de uma linha) ao entrar na tela.
3. **Divisores de meandro:** a faixa grega se "desenha" na horizontal conforme a rolagem (scroll-linked).
4. **Método:** uma linha/espiral áurea liga as 5 etapas e se preenche com a rolagem. Cada etapa acende ao ser alcançada.
5. **Estátuas e colunas:** parallax leve (no máximo 10–15% de deslocamento) nas seções `diferencial` e `quem-conduz`.
6. **Selo "Vita brevis, ars longa":** gira devagar, acompanhando a rolagem.
7. **Menu:** o fundo Pine Teal desce como uma cortina e os links entram em sequência (stagger de 40 ms). O ícone de menu vira "X".
8. **Cards de portfólio:** a imagem é revelada por `clip-path` ao entrar na tela; na página do case, a imagem do hero faz um zoom-out sutil.
9. **Microinterações:** CTA com uma folha de louro deslizando no hover/toque; acordeão do FAQ com altura animada.

Técnica: CSS (transições + `animation-timeline: view()` quando o navegador suportar) e `IntersectionObserver` como base. Atributos declarativos no HTML (`data-motion="reveal-lines" | "draw" | "parallax" | "meander" | "spin-scroll"`) lidos por um único `motion.js`. Sem bibliotecas na v1; o GSAP fica como opção futura.

## 6. Estrutura de arquivos (pasta `Site/` = raiz do repositório)
```
Site/
  index.html
  portfolio/index.html
  portfolio/modelo-case/index.html
  sobre/index.html
  agendar/index.html
  privacidade/index.html
  404.html
  assets/css/tokens.css      ← cores da marca, tipografia, espaçamentos (já preenchido)
  assets/css/base.css        ← reset, tipografia, wireframe em cinza
  assets/css/layout.css      ← grid mobile-first, breakpoints 600/1024
  assets/css/components.css  ← header, menu, CTA bar, cards, acordeão
  assets/css/motion.css      ← estados iniciais e finais dos data-motion
  assets/js/menu.js          ← menu, header que se esconde, barra de CTA
  assets/js/motion.js        ← IntersectionObserver e animações ligadas à rolagem
  assets/img/ assets/svg/ assets/fonts/
  CNAME                      ← arsbranding.com.br
  robots.txt  sitemap.xml  favicon (Logo-flavicon.svg)
  ARQUITETURA.md             ← este documento, para consulta
```
- **Wireframe:** HTML semântico com textos provisórios tirados do briefing, blocos cinza com rótulo (`[imagem: mockup case]`) e um comentário no topo de cada seção descrevendo a intenção e o motion planejado. Já tem SEO básico (title, meta description, Open Graph, JSON-LD `ProfessionalService`).
- **tokens.css:** Pine Teal #004137, Powder Petal #F1DECF, Verdigris #15998C, Black #000 e os tons derivados da paleta. Fontes Canto (títulos) e Open Sans (texto). Os tokens já vêm declarados, mas o wireframe usa cinza; o design troca o mapeamento.
- **Agenda e WhatsApp:** placeholders (`CAL_LINK`, `WHATSAPP_NUMERO`), porque o e-mail e o WhatsApp da marca ainda vão ser criados.

## 7. Repositório e domínio
- `git init` em `Site/`, com remote `https://github.com/lucaserbano/ArsSalutis.git` e branch `main`. Antes de fazer push, confirmar se o repositório remoto já tem conteúdo.
- Alerta: a pasta está no iCloud, que pode sincronizar e corromper o `.git`. Se acontecer algum problema, uma alternativa é clonar o repo fora do iCloud.
- GitHub Pages: Settings → Pages → deploy a partir da branch `main` (raiz), com domínio customizado e HTTPS.
- DNS na Hostinger: 4 registros A em `@` (185.199.108.153, .109.153, .110.153, .111.153) e um CNAME `www` → `lucaserbano.github.io`.
- Pendências fora do código: licença da Canto para uso web (self-host em woff2), autorização dos clientes para os cases, conta no Cal.com, número de WhatsApp.

## 8. Verificação
- Servir localmente (`python3 -m http.server` em `Site/`) e abrir no Chrome a 390 px (mobile) e a 1280 px. Conferir menu, barra de CTA, âncoras, `<details>` do FAQ, `data-motion` disparando e o modo `prefers-reduced-motion`.
- Validar todos os links internos entre as páginas e o 404.
- Depois do push e do DNS: `https://arsbranding.com.br` responde com HTTPS e o `www` redireciona.
