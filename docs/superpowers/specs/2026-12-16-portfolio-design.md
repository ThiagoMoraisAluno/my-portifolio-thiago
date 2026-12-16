# Portfólio Thiago Morais — Design

- **Data:** 2026-12-16
- **Status:** aprovado em brainstorming, aguardando revisão do spec
- **Referência:** https://cristophermartins.com/ (estrutura, navbar, layout e comportamento replicados; conteúdo e assets próprios)

## 1. Objetivo

Portfólio pessoal de um desenvolvedor fullstack voltado a **atrair clientes freelancer**. Deve reproduzir fielmente a estrutura, a navbar, o layout e as animações do site de referência, adaptando conteúdo, serviços e contato ao Thiago.

### Critérios de sucesso

- Visual e comportamento equivalentes à referência (seções, navbar, modal de projeto, página de projetos, tema claro/escuro, seletor de idioma).
- Site bilíngue (PT padrão, EN) com troca de idioma mantendo a página atual.
- 100% estático, sem backend, deploy na Vercel.
- Lighthouse ≥ 95 em Performance, Accessibility e SEO na home (desktop).
- Adicionar um projeto novo = criar uma pasta com `pt.mdx`, `en.mdx` e imagens, sem tocar em código.

### Limite de fidelidade

Replicar layout, estrutura, comportamento, tokens visuais e animações, implementados do zero em Next.js. **Não copiar** código-fonte, ilustrações, logo, fotos ou textos da referência: são autorais. Logo, foto e ilustrações do Thiago entram depois; até lá, placeholders e ícones.

## 2. Tokens visuais (extraídos da referência)

| Token | Escuro | Claro |
| --- | --- | --- |
| `primary` | `#8aed13` | `#8aed13` |
| `secondary` | `#5413ed` | `#5413ed` |
| `tertiary` | `#4c4c64` | `#4c4c64` |
| `bg` | `#131315` | `#fafafa` |
| `text` | `#fafafa` | `#131315` |
| `text-smooth` | `rgba(251,251,255,.6)` | `rgba(12,28,37,.6)` |
| `text-transparent` (bordas) | `rgba(251,251,255,.1)` | `rgba(12,28,37,.1)` |

- Tema padrão: escuro. Tema claro tem textura sutil de grade no fundo (SVG próprio, opacidade ~4%).
- `primary` no tema claro é usado só como fundo/borda, nunca como cor de texto (contraste insuficiente sobre `#fafafa`).
- Fontes (`next/font/google`): **Anybody** (títulos de seção, ~72px desktop), **Mohave** (rótulos, botões, tags, saudação do hero; caixa alta), **Outfit** (corpo, 400/500/700).
- Botão primário: raio 12px, sombra sólida deslocada `0 8px 0 0 var(--text)`.
- Tags: borda 1px `primary`, raio 8px, Mohave 12px caixa alta.

## 3. Estrutura de páginas

### 3.1 Home (`/[locale]`)

1. **Header** — logo TM (link para topo), menu âncora: Início · Projetos · Sobre · Serviços · Contato; alternador de tema; seletor PT/EN (dropdown). Fixo; some ao rolar para baixo e volta ao rolar para cima; após sair do topo vira "pílula" (max-width 980px, fundo `bg`, borda `text-transparent`, raio 12px). Mobile: menu fixo na parte inferior da tela.
2. **Hero** (`#inicio`) — à esquerda avatar circular + saudação "OLÁ, SOU THIAGO MORAIS" (Mohave); à direita título grande (texto definido no conteúdo); botão primário "Meus serviços" → `#servicos`.
3. **Últimos trabalhos** (`#projetos`) — título vertical à esquerda (desktop; horizontal no mobile); carrossel de cards (imagem, título, cliente, tags). Setas e bullets aparecem **só se houver mais cards que o visível**. Botão "Ver mais" → `/[locale]/projetos`. Clique no card abre o projeto (ver 3.3).
4. **Faixa de stack** — rótulo "Tecnologias que uso"; 8–10 logos principais em loop horizontal contínuo.
5. **Sobre** (`#sobre`) — foto com ilustrações flutuantes (placeholder) e dois selos; bio em 3 parágrafos; rótulo "Ferramentas e stacks" + grid com a lista completa de ícones de tecnologias; botões "Contato" (→ `#contato`) e "LinkedIn".
6. **Serviços** (`#servicos`) — rótulo, frase de destaque grande, parágrafo curto e 4 cards: **Landing pages**, **Sites**, **Sistemas web**, **Automações** (ícone/ilustração, título, descrição curta, sub-itens). Grid 4 colunas desktop, 2×2 tablet, 1 coluna mobile.
7. **Contato** (`#contato`) — bloco de fundo `primary` com logo girando, título, texto curto, botão "Entrar em contato" (`mailto:`), ícones LinkedIn, GitHub, Instagram e WhatsApp (`wa.me`).
8. **Footer** — crédito "Desenvolvido por Thiago Morais" e © ano.

### 3.2 Projetos (`/[locale]/projetos`)

Título grande "Projetos", parágrafo, grid de cards (3 colunas desktop, 2 tablet, 1 mobile), mesmo card da home.

### 3.3 Projeto (`/[locale]/projetos/[slug]`)

- **Vindo de navegação interna** (home ou `/projetos`): abre como **modal em tela cheia** via intercepting route; URL muda para `/[locale]/projetos/[slug]`.
- **Acesso direto / refresh / link compartilhado**: renderiza a página inteira com o mesmo conteúdo.
- Layout do conteúdo (`ProjectDetail`, compartilhado): coluna esquerda fixa (título, cliente, tags, texto MDX, link do projeto ao vivo se houver); coluna direita com galeria de imagens com legenda rolando. Mobile: uma coluna.
- Modal: botão "Fechar" no canto superior direito; fecha por botão, Esc ou voltar do navegador (`router.back()`).

### 3.4 404

Página traduzida com título animado ("shake") e botão para a home.

## 4. Arquitetura

### 4.1 Stack

- Next.js (App Router, versão estável atual — confirmar no plano), React 19, TypeScript `strict`.
- Tailwind CSS v4 (tokens via `@theme` + variáveis CSS por tema).
- `next-intl` (locales `pt` padrão e `en`; prefixo sempre presente).
- `next-themes` (atributo `class`, padrão `dark`, sem flash).
- Velite (coleção `projects` com schema zod a partir de MDX).
- Motion (hero, reveal, modal), Lenis (scroll suave), Embla Carousel (carrossel).
- Ícones: `lucide-react` (UI), `simple-icons` (logos de tecnologias).

### 4.2 Pastas

```
content/projects/<slug>/pt.mdx
content/projects/<slug>/en.mdx
public/projects/<slug>/*            # capa e galeria
messages/pt.json, en.json           # textos da interface
src/
  app/[locale]/
    layout.tsx                      # fontes, ThemeProvider, NextIntlClientProvider, SmoothScroll, Header, Footer, slot @modal
    page.tsx                        # home
    template.tsx                    # fade de entrada de página
    not-found.tsx
    projetos/page.tsx
    projetos/[slug]/page.tsx        # página inteira
    @modal/(.)projetos/[slug]/page.tsx
    @modal/default.tsx              # retorna null
  app/sitemap.ts
  app/robots.ts
  i18n/routing.ts, request.ts, navigation.ts
  middleware.ts (ou proxy.ts, conforme a versão do Next)
  components/
    layout/    Header, MobileMenu, ThemeToggle, LocaleSwitcher, Footer
    sections/  Hero, LatestWorks, StackMarquee, About, Services, ContactCta
    project/   ProjectCard, ProjectDetail, ProjectModal
    ui/        Button, Tag, Container, SectionLabel
    motion/    SmoothScroll, Reveal
  lib/site-config.ts                # nome, e-mail, WhatsApp, URLs de redes, lista de stack
  lib/projects.ts                   # getProjects(locale), getProject(locale, slug), getProjectSlugs()
  styles/globals.css                # tokens, temas, keyframes, curvas
```

### 4.3 Modelo de conteúdo (frontmatter do projeto)

| Campo | Tipo | Obrigatório |
| --- | --- | --- |
| `title` | string | sim |
| `summary` | string (uma linha, usada no card) | sim |
| `client` | string | sim |
| `year` | number | sim |
| `tags` | string[] (1+) | sim |
| `cover` | caminho de imagem | sim |
| `gallery` | `{ src, caption }[]` | não |
| `liveUrl` | URL | não |
| `repoUrl` | URL | não |
| `order` | number (menor primeiro) | sim |
| `featured` | boolean (aparece na home) | sim |

O slug vem do nome da pasta e é igual nos dois idiomas. O build falha se o frontmatter for inválido ou se um projeto não tiver os dois arquivos (`pt.mdx` e `en.mdx`).

### 4.4 Fluxo de dados

- Tudo gerado no build: `generateStaticParams` cruza locales × slugs; nenhuma rota dinâmica em runtime, nenhuma API.
- `lib/projects.ts` é a única porta de acesso aos dados de projeto.
- Textos da interface só em `messages/*.json`; dados de contato e redes só em `site-config.ts`. Nenhum texto hardcoded em componente.
- Seletor de idioma troca o prefixo mantendo pathname (e hash, quando houver).

### 4.5 Fronteiras

- `sections/` só compõe; não acessa dados diretamente além de receber props ou ler `messages`.
- `ProjectDetail` é o único lugar que renderiza o conteúdo de um projeto (modal e página reutilizam).
- Componentes de movimento (`SmoothScroll`, `Reveal`) não conhecem conteúdo.

## 5. Movimento

### 5.1 Princípios

- Curvas: `--ease-out: cubic-bezier(0.23,1,0.32,1)`, `--ease-in-out: cubic-bezier(0.77,0,0.175,1)`, `--ease-drawer: cubic-bezier(0.32,0.72,0,1)`.
- Animar apenas `transform` e `opacity` (exceção pontual: largura da pílula do header, disparada uma vez ao cruzar o limiar).
- Hover só com `@media (hover: hover) and (pointer: fine)`.
- Saída mais rápida que entrada. Nada de `transition: all`.

### 5.2 Inventário

| Elemento | Comportamento | Valores |
| --- | --- | --- |
| Lenis | scroll suave; âncoras com offset do header; pausa com modal aberto | `lerp ≈ 0.1`; desligado em reduced-motion; scroll nativo em toque |
| Header some/volta | `translateY(-100%)` conforme direção do scroll | volta 500ms `ease-drawer`, some 350ms |
| Header pílula | fundo, borda, max-width 980px | 400ms `ease-out` |
| Hero entrada | avatar, saudação, linhas do título, botão em sequência | `opacity`, `translateY 16px`, `blur 4px` → 0; 500ms `ease-out`; stagger 60–80ms; uma vez |
| Reveal de seção | ao entrar na viewport | `opacity` + `translateY 24px`; 600ms `ease-out`; once; margem -100px; filhos 50ms |
| Botão primário | pressionar desce como tecla | `translateY(8px)` + sombra 0; 120ms `ease-out` |
| Seta do botão | loop "calling" no hover | 2s, igual à referência |
| Card de projeto | hover: imagem cresce, borda `primary` | `scale(1.04)` 400ms `ease-out` |
| Carrossel | arraste com momentum (Embla); bullet ativo alarga | 300ms `ease-out` |
| Seletor de idioma | dropdown a partir do gatilho | `scale(.96)` + `opacity`; 180ms entra, 120ms sai |
| Tema | troca de cor/fundo | `color`, `background-color` 300ms |
| Modal projeto | overlay fade; painel sobe | overlay 300ms; painel `translateY(24px)` + `opacity` 400ms `ease-drawer`; fecha 250ms |
| Transição de página | fade de entrada via `template.tsx` | 300ms; sem animação de saída |
| Faixa de stack | loop linear; pausa no hover | ~30s |
| Ilustrações (Sobre) | flutuam | alternado, 2s |
| Logo do contato | gira | 4s linear |
| 404 | "shake" no título | 0.4s |

### 5.3 Reduced motion

Remover tudo que move, escala ou gira (Lenis, stagger com translate, loops, flutuação, rotação). Manter apenas fades curtos de opacidade.

### 5.4 Implementação

Motion para hero, reveal e modal; CSS (keyframes/transitions) para o restante, rodando no compositor.

## 6. Erros e casos-limite

- Frontmatter inválido ou idioma faltando: falha de build com mensagem do schema.
- Slug inexistente: `notFound()` → 404 traduzida.
- Caminho sem prefixo de locale válido: o middleware do `next-intl` redireciona para `/pt` + caminho (detecção por `Accept-Language` pode escolher `en`); se a rota resultante não existir, 404.
- 0 projetos `featured`: seção "Últimos trabalhos" não renderiza.
- 1–3 projetos: carrossel sem setas/bullets quando todos cabem na tela.
- Imagem de galeria sem legenda: renderiza sem legenda.
- JavaScript desabilitado: conteúdo legível; links de projeto levam à página inteira.

## 7. SEO

- `generateMetadata` por página e locale: título, descrição, Open Graph, `alternates.languages` (hreflang `pt`/`en`) e canonical.
- `sitemap.ts` com home, `/projetos` e cada projeto nos dois locales.
- `robots.ts`; JSON-LD `Person` na home.
- Imagem OG estática padrão; por projeto, usa a capa.

## 8. Acessibilidade

- HTML semântico; cada seção com heading; link "pular para o conteúdo".
- Foco visível (anel `primary`) em todos os interativos.
- Modal: foco preso, Esc fecha, foco devolvido ao card de origem, `aria-modal` e título associado.
- Carrossel operável por teclado; setas com `aria-label`.
- Alternador de tema e seletor de idioma com rótulos acessíveis.
- Contraste AA nos dois temas.
- `prefers-reduced-motion` respeitado (seção 5.3).

## 9. Performance

- `next/font` sem layout shift; `next/image` com `sizes` corretos; capa do primeiro card com `priority`.
- Lenis, Motion e Embla apenas em componentes cliente; seções estáticas como Server Components.
- Meta Lighthouse ≥ 95 (Performance, Accessibility, SEO) na home desktop.

## 10. Testes

- **Vitest**: schema de projeto (válido/inválido); `lib/projects.ts` (filtro por locale, ordenação por `order`, `featured`, slug inexistente); paridade de chaves entre `messages/pt.json` e `messages/en.json`.
- **Playwright**: home carrega em `/pt` e `/en`; troca de idioma mantém a página; clique no card abre modal e URL muda; acesso direto ao projeto mostra página inteira; Esc fecha o modal e devolve foco; tema alterna e persiste após reload; 404 em slug inexistente.
- **Estático**: ESLint e `tsc --noEmit`.

## 11. Deploy

- Repositório: `github.com/ThiagoMoraisAluno/my-portifolio-thiago`, branch `main`.
- Vercel conectada ao repositório, preview por push. Sem variáveis de ambiente necessárias.

## 12. Fora de escopo

Blog, CMS, formulário de contato, analytics, depoimentos, OG dinâmica por projeto, cursor customizado. Podem entrar depois sem mudar a arquitetura.

## 13. Pendências de conteúdo (do Thiago)

Não bloqueiam a implementação; entram como placeholder marcado:

- Logo/símbolo TM, foto do avatar e da seção Sobre, ilustrações.
- Título do hero, bio (PT/EN), descrições dos 4 serviços.
- E-mail, número de WhatsApp, URLs de LinkedIn, GitHub e Instagram.
- 1–3 projetos com textos e imagens.
- ~~Domínio final~~: definido, `thicodestudio.com.br` (ver §14 item 9).

## 14. Ajustes após a revisão do plano

Revisão técnica (fe-frontend) e auditoria (regis-revisa) do plano de implementação levaram a estes ajustes. Prevalecem sobre as seções anteriores onde houver conflito.

1. **Imagens dos projetos** ficam ao lado do MDX (`content/projects/<slug>/`), não em `public/projects/`. O Velite as copia para `public/static/` com largura, altura e `blurDataURL`.
2. **Ícones de marca** (tecnologias e redes) vêm do `react-icons`: o `lucide-react` 1.x não tem mais marcas e o `simple-icons` não tem LinkedIn.
3. **Stack e redes** ficam em `lib/stack.ts` e `lib/social.ts`, não em `site-config.ts`.
4. **Anel de foco** escuro no tema claro e no bloco verde de contato (verde sobre fundo claro ou verde não tem contraste). Primary no restante do tema escuro.
5. **Modal** animado em CSS (`@starting-style`, `::backdrop`), não em Motion (§5.4).
6. **Entrada do hero** em CSS, não em Motion (§5.4): o título aparece sem esperar o JavaScript, protegendo o LCP. Motion segue no reveal das seções.
7. **404** igual à referência: sem header/footer, título tremendo continuamente (para com movimento reduzido), gerada sob demanda para caminhos desconhecidos. É a única rota não pré-gerada; o restante segue estático (§1, §4.4).
8. **Card de projeto** igual à referência: `summary` como título, nome do projeto em caixa alta e tags; o cliente aparece só no detalhe (§3.1, §4.3).
9. **URL do site**: `NEXT_PUBLIC_SITE_URL`; sem ela, `https://thicodestudio.com.br` no deploy de produção da Vercel (`VERCEL_ENV=production`); nos previews, `VERCEL_PROJECT_PRODUCTION_URL`; local, `http://localhost:3000`.
10. **Tema sem JavaScript**: tokens do escuro em `:root` e do claro em `.light`, para o site abrir escuro mesmo sem JS.
11. **Schema estrito**: frontmatter inválido derruba o build (`strict` do Velite); `liveUrl`/`repoUrl` só aceitam `https://`.
12. **Organização**: `globals.css` em `src/app/`; botão como função de classes (`buttonClasses`), não componente.
13. **Marca**: logo do Thiago (símbolo) no header, no bloco de contato (versão monocromática, girando) e como favicon. A parte clara do símbolo segue o tema via máscara com `currentColor`; a verde é a imagem original. No hover da logo do header aparece o nome `thicodestudio.` (`code` e o ponto em `primary`), subindo com fade como na referência; no celular (≤ 640px) fica sempre visível.
14. **Troca de idioma com navegação de documento inteiro** (`location.replace`, preserva o hash): a navegação client-side envia o header `Next-Url` da página atual e o rewrite da rota interceptada abria o modal no idioma antigo por cima de `/en/projetos/[slug]`.
15. **Limitações aceitas do Next 16**: (a) a 404 sob demanda chega como shell de erro (`<html id="__next_error__">`, status 404, `noindex`) e é montada no cliente; sem JavaScript fica em branco. (b) A URL interna `/{locale}/(.)projetos/{slug}` responde 200 se digitada; tem os mesmos metadados e canonical da página real, então não gera conteúdo duplicado indexável.
