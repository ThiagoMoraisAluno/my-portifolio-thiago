# Portfólio Thiago Morais — Plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir o portfólio bilíngue (PT/EN) do Thiago em Next.js, replicando estrutura, navbar, layout e movimento de cristophermartins.com com conteúdo e assets próprios, estático (só a 404 é gerada sob demanda, como na referência).

**Architecture:** Next.js App Router com todas as rotas sob `src/app/[locale]` geradas no build (exceto a 404 de caminho desconhecido). Textos de interface em `messages/*.json` (next-intl), projetos em MDX tipado pelo Velite (`content/projects/<slug>/{pt,en}.mdx`). O detalhe do projeto é um único componente (`ProjectDetail`) usado tanto na página inteira quanto no modal via intercepting route. Lógica pura (seleção de projetos, validação de idiomas, estado do header, SEO) fica em `src/lib` e tem testes unitários; o comportamento de ponta a ponta é coberto por Playwright.

**Tech Stack:** Next.js 16.5 · React 19.3 · TypeScript 5.9 (strict) · Tailwind CSS 4.3 · next-intl 4.17 · next-themes 0.4 · Velite 0.4 · Motion 15 · Lenis 1.3 · Embla Carousel 8.6 · lucide-react · react-icons · Vitest 5 · Playwright 1.66

**Spec:** [docs/superpowers/specs/2026-12-16-portfolio-design.md](../specs/2026-12-16-portfolio-design.md)

---

## Convenções para quem executa

- Shell: os comandos são para o Bash (Git Bash) na raiz `C:\my-portifolio-thiago`.
- Todo commit termina com a linha de coautoria. Use sempre o formato:
  `git commit -m "<tipo>: <mensagem>" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"`
- **Não fazer push.** O push é feito pelo usuário no terminal dele (a sessão não tem credencial do GitHub).
- Textos marcados `PENDENTE (spec §13)` são placeholders de conteúdo que o usuário vai trocar. Não inventar dados pessoais (e-mail, telefone, URLs de perfil) além dos que estão aqui.
- Quando um comando de instalação falhar por conflito de `peerDependencies`, **parar e relatar** (não usar `--force` nem `--legacy-peer-deps` sem autorização).
- Nomes de ícones de `lucide-react` e `react-icons` foram escolhidos entre os estáveis. Se algum import falhar no `typecheck`, procurar o nome atual em https://lucide.dev/icons ou https://react-icons.github.io/react-icons e trocar só o nome.

## Mapa de arquivos

```
package.json, tsconfig.json, next.config.mjs, postcss.config.mjs, eslint.config.mjs
vitest.config.ts, playwright.config.ts, velite.config.ts, .gitignore (modificado)
messages/pt.json, messages/en.json
content/projects/projeto-exemplo/{pt.mdx,en.mdx,cover.png,gallery-1.png,gallery-2.png}
public/images/{avatar.png,about.png}, public/og.png
scripts/make-placeholders.mjs           # gera as imagens placeholder
e2e/site.spec.ts
src/
  proxy.ts                              # middleware do next-intl (Next 16 chama de proxy)
  app/
    layout.tsx                          # root passthrough (exigido pelo not-found raiz)
    not-found.tsx                       # 404 fora de locale
    globals.css                         # tokens, temas, keyframes, header, hero, modal, 404, prose
    fonts.ts                            # Anybody, Mohave, Outfit
    sitemap.ts, robots.ts
    [locale]/
      layout.tsx                        # html/body, providers, header, footer, slot @modal
      template.tsx                      # fade de entrada de página
      page.tsx                          # home
      not-found.tsx                     # 404 traduzida (sem header/footer, como a referência)
      [...rest]/page.tsx                # qualquer rota desconhecida -> 404 traduzida (sob demanda)
      projetos/page.tsx                 # grid de projetos
      projetos/[slug]/page.tsx          # projeto em página inteira
      @modal/default.tsx
      @modal/page.tsx                   # fecha o modal ao ir para a raiz do idioma
      @modal/[...rest]/page.tsx         # fecha o modal em navegação para outra rota
      @modal/(.)projetos/[slug]/page.tsx
  i18n/routing.ts, navigation.ts, request.ts, flatten-keys.ts, messages.test.ts
  lib/
    site-config.ts                      # nome, URL, e-mail, WhatsApp, redes
    social.ts                           # links sociais + ícones
    stack.ts                            # tecnologias + ícones
    seo.ts, seo.test.ts                 # canonical, hreflang e Open Graph
    header-state.ts, header-state.test.ts
    projects.ts                         # porta de acesso aos projetos (usa .velite)
    content/locale-pairs.ts, locale-pairs.test.ts
    content/select.ts, select.test.ts
    content/project-schema.ts, project-schema.test.ts
  hooks/use-header-state.ts
  components/
    providers.tsx
    mdx-content.tsx
    person-json-ld.tsx
    ui/button.ts, tag.tsx, container.tsx, section-label.tsx, logo.tsx
    motion/lenis-store.ts, smooth-scroll.tsx, reveal.tsx
    layout/nav-items.ts, section-link.tsx, header.tsx, theme-toggle.tsx, locale-switcher.tsx, mobile-nav.tsx, footer.tsx
    sections/hero.tsx, latest-works.tsx, stack-marquee.tsx, about.tsx, services.tsx, contact-cta.tsx
    project/project-card.tsx, project-detail.tsx, project-modal.tsx
```

## Ajustes em relação ao spec

Registrados também no spec, §14.

1. Imagens dos projetos ficam ao lado do MDX (`content/projects/<slug>/`), não em `public/projects/<slug>/`. O Velite copia para `public/static/` e entrega largura, altura e `blurDataURL`, que o `next/image` precisa para não causar layout shift.
2. Ícones de tecnologia e redes vêm do `react-icons`: o `lucide-react` 1.x não tem mais marcas e o `simple-icons` não tem LinkedIn.
3. Stack e redes ficam em `lib/stack.ts` e `lib/social.ts` (dados + ícone), e não em `site-config.ts`.
4. Anel de foco escuro no tema claro e no bloco verde de contato: verde sobre fundo claro ou verde não tem contraste.
5. Animação do modal em CSS (`@starting-style` + `::backdrop`), não em Motion.
6. Entrada do hero em CSS, não em Motion: o título aparece sem esperar o JavaScript (LCP). Motion continua no reveal das seções.
7. 404 como na referência: sem header/footer, título tremendo sem parar, gerada sob demanda para caminhos desconhecidos (única rota não pré-gerada).
8. Card de projeto como na referência: resumo como título, nome do projeto em caixa alta e tags (o cliente aparece só no detalhe).
9. URL do site: `NEXT_PUBLIC_SITE_URL`, senão o domínio de produção da Vercel; domínio próprio (`thiagomorais.com`, ainda não definido) entra ligando-o ao projeto na Vercel.
10. Tokens do tema escuro em `:root` (o claro em `.light`): sem JavaScript o site abre escuro.
11. Schema estrito: frontmatter inválido derruba o build; `liveUrl`/`repoUrl` só aceitam `https://`.
12. Organização interna: `globals.css` em `src/app/`; botão como função de classes (`buttonClasses`), não componente.

---

### Task 1: Fundação do projeto

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.mjs`, `postcss.config.mjs`, `eslint.config.mjs`, `vitest.config.ts`
- Modify: `.gitignore`

- [ ] **Step 1: Criar `package.json`**

```json
{
  "name": "my-portifolio-thiago",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "content": "velite build",
    "lint": "eslint .",
    "typecheck": "velite build && tsc --noEmit",
    "test": "vitest run",
    "test:e2e": "playwright test",
    "placeholders": "node scripts/make-placeholders.mjs"
  }
}
```

- [ ] **Step 2: Instalar dependências de runtime**

Run:
```bash
npm install next@16.5.2 react@19.3.1 react-dom@19.3.1 next-intl@4.17.3 next-themes@0.4.6 motion@15.0.3 lenis@1.3.30 embla-carousel-react@8.6.0 lucide-react@1.93.0 react-icons@5.7.0
```
Expected: `added N packages`, sem `ERESOLVE`.

- [ ] **Step 3: Instalar dependências de desenvolvimento**

Run:
```bash
npm install -D typescript@~5.9 @types/node@22 @types/react@19 @types/react-dom@19 tailwindcss@4.3.5 @tailwindcss/postcss@4.3.5 velite@0.4.0 sharp@0.35.6 eslint eslint-config-next@16.5.2 vitest@5.1.2 @playwright/test@1.66.0
```
Expected: sem `ERESOLVE`. TypeScript fica fixado em 5.9 de propósito: o 7.x (port nativo) é recente e a integração do `next build` com ele não foi verificada. Se o `eslint` mais novo conflitar com `eslint-config-next`, parar e relatar.

- [ ] **Step 4: Criar `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"],
      "#site/content": ["./.velite"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts", ".next/dev/types/**/*.ts"],
  "exclude": ["node_modules", ".next", "public/static"]
}
```

Observação: o `next dev`/`next build` pode reescrever campos deste arquivo (por exemplo `jsx`). Aceitar o que o Next ajustar.

- [ ] **Step 5: Criar `next.config.mjs`**

O Velite precisa terminar antes do Next compilar (senão `#site/content` não existe). No Next 16 o `process.argv` não contém `dev` durante o `next dev`, por isso a decisão usa a `phase` que o Next passa para a função de config. `VELITE_DEV` deixa o Velite tolerante a erro de frontmatter só no dev (ver `strict` na Task 3); no build ele falha.

```js
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from 'next/constants.js';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

export default async function config(phase) {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  if (!process.env.VELITE_STARTED && (isDev || phase === PHASE_PRODUCTION_BUILD)) {
    process.env.VELITE_STARTED = '1';
    if (isDev) process.env.VELITE_DEV = '1';
    const { build } = await import('velite');
    await build({ watch: isDev, clean: !isDev });
  }
  return withNextIntl(nextConfig);
}
```

Se o Turbopack não resolver `#site/content` pelo `paths` do tsconfig ("Module not found"), espelhar o alias no `package.json`: `"imports": { "#site/content": "./.velite/index.js" }`.

- [ ] **Step 6: Criar `postcss.config.mjs`**

```js
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};

export default config;
```

- [ ] **Step 7: Criar `eslint.config.mjs`**

```js
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    '.velite/**',
    'public/static/**',
    'playwright-report/**',
    'test-results/**',
  ]),
]);
```

- [ ] **Step 8: Criar `vitest.config.ts`**

```ts
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
```

- [ ] **Step 9: Acrescentar ao `.gitignore`**

Adicionar ao final do arquivo existente:

```
# velite assets
public/static/

# local Claude Code settings
.claude/settings.local.json
```

- [ ] **Step 10: Verificar o runner de testes**

Run: `npx vitest run --passWithNoTests`
Expected: `No test files found, exiting with code 0`.

- [ ] **Step 11: Commit**

```bash
git add package.json package-lock.json tsconfig.json next.config.mjs postcss.config.mjs eslint.config.mjs vitest.config.ts .gitignore
git commit -m "chore: set up Next.js, Tailwind, Velite and test tooling" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: Internacionalização e mensagens

**Files:**
- Create: `src/i18n/routing.ts`, `src/i18n/navigation.ts`, `src/i18n/request.ts`, `src/i18n/flatten-keys.ts`, `src/i18n/messages.test.ts`, `src/proxy.ts`, `messages/pt.json`, `messages/en.json`

- [ ] **Step 1: Escrever o teste que falha**

`src/i18n/messages.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import en from '../../messages/en.json';
import pt from '../../messages/pt.json';
import { flattenKeys } from './flatten-keys';

describe('flattenKeys', () => {
  it('flattens nested objects into dotted keys', () => {
    expect(flattenKeys({ a: { b: 'x', c: { d: 'y' } }, e: 'z' })).toEqual(['a.b', 'a.c.d', 'e']);
  });

  it('returns an empty list for an empty object', () => {
    expect(flattenKeys({})).toEqual([]);
  });
});

describe('messages', () => {
  it('pt and en define exactly the same keys', () => {
    expect(flattenKeys(en).sort()).toEqual(flattenKeys(pt).sort());
  });

  it('have no empty strings', () => {
    const values = (obj: unknown): string[] =>
      typeof obj === 'string' ? [obj] : Object.values(obj as Record<string, unknown>).flatMap(values);
    expect(values(pt).filter((v) => v.trim() === '')).toEqual([]);
    expect(values(en).filter((v) => v.trim() === '')).toEqual([]);
  });
});
```

- [ ] **Step 2: Rodar e confirmar a falha**

Run: `npx vitest run src/i18n/messages.test.ts`
Expected: FAIL — `Failed to resolve import "./flatten-keys"` (e os JSON ainda não existem).

- [ ] **Step 3: Implementar `src/i18n/flatten-keys.ts`**

```ts
/** Lista as chaves de um objeto aninhado em notação de ponto (`a.b.c`). Arrays contam como folha. */
export function flattenKeys(value: unknown, prefix = ''): string[] {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return prefix ? [prefix] : [];
  }
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    flattenKeys(child, prefix ? `${prefix}.${key}` : key),
  );
}
```

- [ ] **Step 4: Criar `messages/pt.json`**

Textos marcados no spec §13 como pendentes (hero, bio, serviços) são placeholders realistas para o usuário trocar.

```json
{
  "Metadata": {
    "title": "Thiago Morais — Desenvolvedor Fullstack",
    "description": "Landing pages, sites, sistemas web e automações sob medida. Do banco de dados à interface.",
    "jobTitle": "Desenvolvedor Fullstack"
  },
  "Nav": {
    "label": "Navegação principal",
    "home": "Início",
    "projects": "Projetos",
    "about": "Sobre",
    "services": "Serviços",
    "contact": "Contato",
    "skip": "Pular para o conteúdo"
  },
  "Theme": {
    "toggle": "Alternar tema claro e escuro"
  },
  "Locale": {
    "label": "Idioma",
    "pt": "Português",
    "en": "English"
  },
  "Hero": {
    "greeting": "Olá, sou Thiago Morais",
    "titleLine1": "Desenvolvedor Fullstack",
    "titleLine2": "& Criador de Produtos Web",
    "cta": "Meus serviços",
    "avatarAlt": "Foto de Thiago Morais"
  },
  "Works": {
    "title": "Últimos trabalhos",
    "seeMore": "Ver mais",
    "previous": "Projetos anteriores",
    "next": "Próximos projetos",
    "goTo": "Ir para o grupo {index}"
  },
  "Stack": {
    "label": "Tecnologias que uso"
  },
  "About": {
    "title": "Lógica, produto e código",
    "badgeCode": "Código",
    "badgeProduct": "Produto",
    "photoAlt": "Thiago Morais trabalhando",
    "p1": "Sou Thiago Morais, desenvolvedor fullstack. Construo produtos web completos: do banco de dados e das APIs até a interface que o seu cliente usa.",
    "p2": "Trabalho com Next.js, React, TypeScript e Node.js, com foco em performance, código limpo e uma experiência que converte.",
    "p3": "Se você precisa de uma landing page, um site, um sistema ou uma automação que tire trabalho manual do seu dia, vamos conversar.",
    "toolsLabel": "Ferramentas e stacks",
    "contact": "Contato",
    "linkedin": "LinkedIn"
  },
  "Services": {
    "label": "Serviços",
    "title": "Transformo ideias em produtos digitais que funcionam",
    "description": "Seja uma página para vender, um site institucional ou um sistema sob medida, eu cuido do planejamento ao deploy.",
    "landing": {
      "title": "Landing pages",
      "description": "Páginas focadas em conversão, rápidas e prontas para anúncios e SEO.",
      "item1": "Estrutura pensada para conversão",
      "item2": "Integração com formulários e WhatsApp",
      "item3": "Carregamento rápido"
    },
    "sites": {
      "title": "Sites",
      "description": "Sites institucionais com várias páginas, fáceis de manter e prontos para crescer.",
      "item1": "Design responsivo",
      "item2": "SEO técnico",
      "item3": "Conteúdo fácil de atualizar"
    },
    "systems": {
      "title": "Sistemas web",
      "description": "Painéis, SaaS e áreas logadas com regras de negócio, banco de dados e APIs.",
      "item1": "Autenticação e permissões",
      "item2": "Banco de dados e APIs",
      "item3": "Deploy e monitoramento"
    },
    "automations": {
      "title": "Automações",
      "description": "Integrações e rotinas que eliminam tarefas manuais e conectam as suas ferramentas.",
      "item1": "Integração entre sistemas",
      "item2": "Bots e notificações",
      "item3": "Relatórios automáticos"
    }
  },
  "Contact": {
    "title": "Vamos fazer acontecer!",
    "description": "Do primeiro rascunho ao produto no ar. Me conta a sua ideia e vamos tirar o seu projeto do papel.",
    "cta": "Entrar em contato",
    "linkedin": "LinkedIn",
    "github": "GitHub",
    "instagram": "Instagram",
    "whatsapp": "WhatsApp"
  },
  "Footer": {
    "credit": "Desenvolvido por Thiago Morais"
  },
  "Projects": {
    "title": "Projetos",
    "description": "Uma seleção de projetos que mostram como transformo problemas em produtos digitais.",
    "close": "Fechar",
    "client": "Cliente",
    "year": "Ano",
    "live": "Ver projeto no ar",
    "repo": "Ver código",
    "back": "Voltar aos projetos"
  },
  "NotFound": {
    "title": "Erro 404",
    "subtitle": "Página não encontrada",
    "description": "Essa página não existe ou mudou de endereço.",
    "cta": "Voltar ao início"
  }
}
```

- [ ] **Step 5: Criar `messages/en.json`**

```json
{
  "Metadata": {
    "title": "Thiago Morais — Fullstack Developer",
    "description": "Custom landing pages, websites, web systems and automations. From the database to the interface.",
    "jobTitle": "Fullstack Developer"
  },
  "Nav": {
    "label": "Main navigation",
    "home": "Home",
    "projects": "Projects",
    "about": "About",
    "services": "Services",
    "contact": "Contact",
    "skip": "Skip to content"
  },
  "Theme": {
    "toggle": "Toggle light and dark theme"
  },
  "Locale": {
    "label": "Language",
    "pt": "Português",
    "en": "English"
  },
  "Hero": {
    "greeting": "Hi, I'm Thiago Morais",
    "titleLine1": "Fullstack Developer",
    "titleLine2": "& Web Product Builder",
    "cta": "My services",
    "avatarAlt": "Photo of Thiago Morais"
  },
  "Works": {
    "title": "Latest works",
    "seeMore": "See more",
    "previous": "Previous projects",
    "next": "Next projects",
    "goTo": "Go to group {index}"
  },
  "Stack": {
    "label": "Technologies I use"
  },
  "About": {
    "title": "Logic, product and code",
    "badgeCode": "Code",
    "badgeProduct": "Product",
    "photoAlt": "Thiago Morais at work",
    "p1": "I'm Thiago Morais, a fullstack developer. I build complete web products: from the database and APIs to the interface your customers use.",
    "p2": "I work with Next.js, React, TypeScript and Node.js, focused on performance, clean code and an experience that converts.",
    "p3": "If you need a landing page, a website, a system or an automation that takes manual work off your day, let's talk.",
    "toolsLabel": "Tools and stacks",
    "contact": "Contact",
    "linkedin": "LinkedIn"
  },
  "Services": {
    "label": "Services",
    "title": "I turn ideas into digital products that work",
    "description": "Whether it's a page that sells, a company website or a custom system, I handle it from planning to deploy.",
    "landing": {
      "title": "Landing pages",
      "description": "Conversion-focused pages, fast and ready for ads and SEO.",
      "item1": "Structure built to convert",
      "item2": "Forms and WhatsApp integration",
      "item3": "Fast loading"
    },
    "sites": {
      "title": "Websites",
      "description": "Multi-page company websites, easy to maintain and ready to grow.",
      "item1": "Responsive design",
      "item2": "Technical SEO",
      "item3": "Easy content updates"
    },
    "systems": {
      "title": "Web systems",
      "description": "Dashboards, SaaS and logged-in areas with business rules, databases and APIs.",
      "item1": "Authentication and permissions",
      "item2": "Databases and APIs",
      "item3": "Deploy and monitoring"
    },
    "automations": {
      "title": "Automations",
      "description": "Integrations and routines that remove manual tasks and connect your tools.",
      "item1": "System integrations",
      "item2": "Bots and notifications",
      "item3": "Automated reports"
    }
  },
  "Contact": {
    "title": "Let's make it happen!",
    "description": "From the first sketch to a live product. Tell me your idea and let's get your project off the ground.",
    "cta": "Get in touch",
    "linkedin": "LinkedIn",
    "github": "GitHub",
    "instagram": "Instagram",
    "whatsapp": "WhatsApp"
  },
  "Footer": {
    "credit": "Designed and built by Thiago Morais"
  },
  "Projects": {
    "title": "Projects",
    "description": "A selection of projects that show how I turn problems into digital products.",
    "close": "Close",
    "client": "Client",
    "year": "Year",
    "live": "See it live",
    "repo": "See the code",
    "back": "Back to projects"
  },
  "NotFound": {
    "title": "404 Error",
    "subtitle": "Page not found",
    "description": "This page doesn't exist or has moved.",
    "cta": "Back to home"
  }
}
```

- [ ] **Step 6: Rodar e confirmar que passa**

Run: `npx vitest run src/i18n/messages.test.ts`
Expected: PASS (4 tests).

- [ ] **Step 7: Criar `src/i18n/routing.ts`**

```ts
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['pt', 'en'],
  defaultLocale: 'pt',
  // O hreflang sai dos metadados (Task 12); o header `Link` do proxy teria outro x-default.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];

/** Códigos de cada idioma em cada contexto: `<html lang>`/hreflang e `og:locale`. */
export const LOCALE_META: Record<Locale, { htmlLang: string; ogLocale: string }> = {
  pt: { htmlLang: 'pt-BR', ogLocale: 'pt_BR' },
  en: { htmlLang: 'en', ogLocale: 'en_US' },
};
```

- [ ] **Step 8: Criar `src/i18n/navigation.ts`**

```ts
import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
```

- [ ] **Step 9: Criar `src/i18n/request.ts`**

```ts
import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
```

- [ ] **Step 10: Criar `src/proxy.ts`**

No Next 16 o antigo `middleware.ts` se chama `proxy.ts`. O matcher ignora arquivos com ponto (imagens, `sitemap.xml`, `/static/...`).

```ts
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
};
```

- [ ] **Step 11: Commit**

```bash
git add src/i18n src/proxy.ts messages
git commit -m "feat: add next-intl routing and pt/en messages" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 3: Conteúdo dos projetos (Velite)

**Files:**
- Create: `src/lib/content/locale-pairs.ts`, `src/lib/content/locale-pairs.test.ts`, `src/lib/content/select.ts`, `src/lib/content/select.test.ts`, `src/lib/content/project-schema.ts`, `src/lib/content/project-schema.test.ts`, `velite.config.ts`, `scripts/make-placeholders.mjs`, `content/projects/projeto-exemplo/pt.mdx`, `content/projects/projeto-exemplo/en.mdx`, `src/lib/projects.ts`, `src/components/mdx-content.tsx`

- [ ] **Step 1: Escrever o teste de validação de idiomas (falha)**

`src/lib/content/locale-pairs.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { routing } from '@/i18n/routing';
import { CONTENT_LOCALES, assertLocalePairs } from './locale-pairs';

describe('assertLocalePairs', () => {
  it('accepts projects that have every locale', () => {
    expect(() =>
      assertLocalePairs([
        { slug: 'a', locale: 'pt' },
        { slug: 'a', locale: 'en' },
      ]),
    ).not.toThrow();
  });

  it('accepts an empty list', () => {
    expect(() => assertLocalePairs([])).not.toThrow();
  });

  it('fails when a project misses a locale, naming project and file', () => {
    expect(() =>
      assertLocalePairs([
        { slug: 'a', locale: 'pt' },
        { slug: 'b', locale: 'pt' },
        { slug: 'b', locale: 'en' },
      ]),
    ).toThrow('Projeto "a" sem en.mdx');
  });

  it('fails on an unknown locale file', () => {
    expect(() => assertLocalePairs([{ slug: 'a', locale: 'es' }])).toThrow('idioma "es" inválido');
  });

  it('stays in sync with the routing locales', () => {
    expect([...CONTENT_LOCALES]).toEqual([...routing.locales]);
  });
});
```

- [ ] **Step 2: Rodar e confirmar a falha**

Run: `npx vitest run src/lib/content/locale-pairs.test.ts`
Expected: FAIL — `Failed to resolve import "./locale-pairs"`.

- [ ] **Step 3: Implementar `src/lib/content/locale-pairs.ts`**

Fica sem importar `next-intl` porque o `velite.config.ts` usa este arquivo; o teste acima garante que a lista continua igual à do routing.

```ts
export const CONTENT_LOCALES = ['pt', 'en'] as const;

type LocalizedEntry = { slug: string; locale: string };

/** Falha o build se um projeto tiver arquivo de idioma inválido ou faltar algum idioma. */
export function assertLocalePairs(entries: readonly LocalizedEntry[]): void {
  const localesBySlug = new Map<string, Set<string>>();

  for (const { slug, locale } of entries) {
    if (!(CONTENT_LOCALES as readonly string[]).includes(locale)) {
      throw new Error(`Projeto "${slug}": idioma "${locale}" inválido. Use ${CONTENT_LOCALES.map((l) => `${l}.mdx`).join(' ou ')}.`);
    }
    const locales = localesBySlug.get(slug) ?? new Set<string>();
    locales.add(locale);
    localesBySlug.set(slug, locales);
  }

  const problems = [...localesBySlug].flatMap(([slug, locales]) =>
    CONTENT_LOCALES.filter((locale) => !locales.has(locale)).map((locale) => `Projeto "${slug}" sem ${locale}.mdx`),
  );

  if (problems.length > 0) {
    throw new Error(problems.join('\n'));
  }
}
```

- [ ] **Step 4: Rodar e confirmar que passa**

Run: `npx vitest run src/lib/content/locale-pairs.test.ts`
Expected: PASS (5 tests).

- [ ] **Step 5: Escrever o teste de seleção de projetos (falha)**

`src/lib/content/select.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { findProject, selectFeatured, selectProjects } from './select';

const all = [
  { slug: 'b', locale: 'pt', order: 2, featured: true },
  { slug: 'a', locale: 'pt', order: 1, featured: false },
  { slug: 'a', locale: 'en', order: 1, featured: false },
  { slug: 'c', locale: 'pt', order: 2, featured: true },
];

describe('selectProjects', () => {
  it('keeps only the requested locale, sorted by order then slug', () => {
    expect(selectProjects(all, 'pt').map((p) => p.slug)).toEqual(['a', 'b', 'c']);
  });

  it('returns an empty list for a locale without projects', () => {
    expect(selectProjects(all, 'es')).toEqual([]);
  });

  it('does not mutate the input', () => {
    const before = all.map((p) => p.slug);
    selectProjects(all, 'pt');
    expect(all.map((p) => p.slug)).toEqual(before);
  });
});

describe('selectFeatured', () => {
  it('keeps only featured projects of the locale, in order', () => {
    expect(selectFeatured(all, 'pt').map((p) => p.slug)).toEqual(['b', 'c']);
  });

  it('returns an empty list when the locale has no featured project', () => {
    expect(selectFeatured(all, 'en')).toEqual([]);
  });
});

describe('findProject', () => {
  it('finds by locale and slug', () => {
    expect(findProject(all, 'en', 'a')).toEqual({ slug: 'a', locale: 'en', order: 1, featured: false });
  });

  it('returns undefined for an unknown slug', () => {
    expect(findProject(all, 'pt', 'zzz')).toBeUndefined();
  });

  it('returns undefined when the slug exists only in another locale', () => {
    expect(findProject(all, 'en', 'b')).toBeUndefined();
  });
});
```

- [ ] **Step 6: Rodar e confirmar a falha**

Run: `npx vitest run src/lib/content/select.test.ts`
Expected: FAIL — `Failed to resolve import "./select"`.

- [ ] **Step 7: Implementar `src/lib/content/select.ts`**

```ts
type Selectable = { slug: string; locale: string; order: number };

export function selectProjects<T extends Selectable>(all: readonly T[], locale: string): T[] {
  return all
    .filter((project) => project.locale === locale)
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

export function selectFeatured<T extends Selectable & { featured: boolean }>(all: readonly T[], locale: string): T[] {
  return selectProjects(all, locale).filter((project) => project.featured);
}

export function findProject<T extends Selectable>(all: readonly T[], locale: string, slug: string): T | undefined {
  return all.find((project) => project.locale === locale && project.slug === slug);
}
```

- [ ] **Step 8: Rodar e confirmar que passa**

Run: `npx vitest run src/lib/content/select.test.ts`
Expected: PASS (8 tests).

- [ ] **Step 9: Escrever o teste do schema do frontmatter (falha)**

Os campos simples do frontmatter ficam num módulo próprio para serem testados sem o Velite precisar ler arquivos. `cover`, `gallery`, `path` e `body` dependem do contexto do Velite e ficam no `velite.config.ts`.

`src/lib/content/project-schema.test.ts`:

```ts
import { s } from 'velite';
import { describe, expect, it } from 'vitest';
import { projectFields } from './project-schema';

const schema = s.object(projectFields);

const valid = {
  title: 'Projeto',
  summary: 'Resumo do projeto',
  client: 'Cliente',
  year: 2026,
  tags: ['Next.js'],
  liveUrl: 'https://example.com',
  order: 1,
  featured: true,
};

const accepts = (data: unknown) => schema.safeParse(data).success;

describe('project frontmatter schema', () => {
  it('accepts a complete project', () => {
    expect(accepts(valid)).toBe(true);
  });

  it('accepts a project without live and repository links', () => {
    const { liveUrl: _liveUrl, ...withoutLinks } = valid;
    expect(accepts(withoutLinks)).toBe(true);
  });

  it('rejects a project without title', () => {
    const { title: _title, ...withoutTitle } = valid;
    expect(accepts(withoutTitle)).toBe(false);
  });

  it('rejects an empty tag list', () => {
    expect(accepts({ ...valid, tags: [] })).toBe(false);
  });

  it('rejects a non-integer year', () => {
    expect(accepts({ ...valid, year: 2026.5 })).toBe(false);
  });

  it('rejects links that are not https URLs', () => {
    expect(accepts({ ...valid, liveUrl: 'abc' })).toBe(false);
    expect(accepts({ ...valid, repoUrl: 'http://example.com' })).toBe(false);
    expect(accepts({ ...valid, liveUrl: 'javascript:alert(1)' })).toBe(false);
  });
});
```

- [ ] **Step 10: Rodar e confirmar a falha**

Run: `npx vitest run src/lib/content/project-schema.test.ts`
Expected: FAIL — `Failed to resolve import "./project-schema"`. Se a falha for ao importar `velite` (e não o módulo local), parar e relatar: não trocar por `zod` avulso, porque o Velite usa a própria instância do Zod e os dois não se misturam no `s.object`.

- [ ] **Step 11: Implementar `src/lib/content/project-schema.ts`**

```ts
import { s } from 'velite';

/** Só https: evita `javascript:` e links inseguros nos botões do case. */
const httpsUrl = s.string().url().startsWith('https://', 'Use uma URL que comece com https://');

/** Campos do frontmatter que não dependem de arquivo (imagens, caminho e corpo ficam no velite.config). */
export const projectFields = {
  title: s.string().min(1).max(120),
  summary: s.string().min(1).max(200),
  client: s.string().min(1),
  year: s.number().int(),
  tags: s.array(s.string().min(1)).min(1),
  liveUrl: httpsUrl.optional(),
  repoUrl: httpsUrl.optional(),
  order: s.number(),
  featured: s.boolean(),
};
```

- [ ] **Step 12: Rodar e confirmar que passa**

Run: `npx vitest run src/lib/content/project-schema.test.ts`
Expected: PASS (6 tests).

- [ ] **Step 13: Criar `velite.config.ts`**

`s.path()` devolve `projects/<slug>/<locale>` (sem extensão). O `split` aceita `/` e `\` por segurança no Windows. `strict` faz qualquer erro de frontmatter derrubar o build (o padrão do Velite só avisa e descarta o arquivo); no `next dev` fica desligado para um erro de digitação não derrubar o servidor.

```ts
import { defineCollection, defineConfig, s } from 'velite';
import { assertLocalePairs } from './src/lib/content/locale-pairs';
import { projectFields } from './src/lib/content/project-schema';

const projects = defineCollection({
  name: 'Project',
  pattern: 'projects/*/*.mdx',
  schema: s
    .object({
      ...projectFields,
      cover: s.image(),
      gallery: s.array(s.object({ src: s.image(), caption: s.string().optional() })).default([]),
      path: s.path(),
      body: s.mdx(),
    })
    .transform((data) => {
      const [, slug, locale] = data.path.split(/[\\/]/);
      return { ...data, slug, locale };
    }),
});

export default defineConfig({
  root: 'content',
  strict: process.env.VELITE_DEV !== '1',
  output: {
    data: '.velite',
    assets: 'public/static',
    base: '/static/',
    name: '[name]-[hash:6].[ext]',
    clean: true,
  },
  collections: { projects },
  prepare: ({ projects }) => {
    assertLocalePairs(projects);
  },
});
```

- [ ] **Step 14: Criar `scripts/make-placeholders.mjs`**

Gera as imagens provisórias (capa e galeria do projeto exemplo, avatar, foto do Sobre, imagem OG). Arquivo que já existe é mantido, para não apagar uma foto real; `--force` regera tudo.

```js
import { existsSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import sharp from 'sharp';

const force = process.argv.includes('--force');

const images = [
  { file: 'content/projects/projeto-exemplo/cover.png', w: 1600, h: 1200, bg: '#5413ed', label: 'Projeto exemplo' },
  { file: 'content/projects/projeto-exemplo/gallery-1.png', w: 1600, h: 1000, bg: '#1f1f24', label: 'Tela inicial' },
  { file: 'content/projects/projeto-exemplo/gallery-2.png', w: 1600, h: 1000, bg: '#26262c', label: 'Painel administrativo' },
  { file: 'public/images/avatar.png', w: 400, h: 400, bg: '#8aed13', label: 'TM', dark: true },
  { file: 'public/images/about.png', w: 800, h: 1000, bg: '#8aed13', label: 'Sua foto aqui', dark: true },
  { file: 'public/og.png', w: 1200, h: 630, bg: '#131315', label: 'Thiago Morais' },
];

for (const { file, w, h, bg, label, dark } of images) {
  if (existsSync(file) && !force) {
    console.log(`skip ${file} (já existe)`);
    continue;
  }
  const fontSize = Math.round(Math.min(w, h) / 8);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="100%" height="100%" fill="${bg}"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
      font-family="Arial, sans-serif" font-weight="700" font-size="${fontSize}"
      fill="${dark ? '#131315' : '#fafafa'}">${label}</text>
  </svg>`;
  await mkdir(dirname(file), { recursive: true });
  await sharp(Buffer.from(svg)).png().toFile(file);
  console.log(`ok ${file}`);
}
```

Run: `npm run placeholders`
Expected: seis linhas `ok ...`.

- [ ] **Step 15: Criar `content/projects/projeto-exemplo/pt.mdx`**

```mdx
---
title: Projeto exemplo
summary: Plataforma web de exemplo para mostrar a estrutura de um case.
client: Cliente Exemplo
year: 2026
tags: [Next.js, TypeScript, PostgreSQL]
cover: ./cover.png
gallery:
  - src: ./gallery-1.png
    caption: Tela inicial
  - src: ./gallery-2.png
    caption: Painel administrativo
liveUrl: https://example.com
order: 1
featured: true
---

Este é um projeto de exemplo. Troque este texto pelo case real.

## O desafio

Descreva o problema do cliente e o contexto em que ele estava.

## A solução

- O que foi construído
- As principais decisões técnicas

## O resultado

Métricas, impacto ou um depoimento do cliente.
```

- [ ] **Step 16: Criar `content/projects/projeto-exemplo/en.mdx`**

```mdx
---
title: Sample project
summary: Sample web platform that shows the structure of a case study.
client: Sample Client
year: 2026
tags: [Next.js, TypeScript, PostgreSQL]
cover: ./cover.png
gallery:
  - src: ./gallery-1.png
    caption: Home screen
  - src: ./gallery-2.png
    caption: Admin dashboard
liveUrl: https://example.com
order: 1
featured: true
---

This is a sample project. Replace this text with the real case study.

## The challenge

Describe the client's problem and the context they were in.

## The solution

- What was built
- The main technical decisions

## The result

Metrics, impact or a client testimonial.
```

- [ ] **Step 17: Gerar o conteúdo e conferir a saída**

Run: `npx velite build`
Expected: termina sem erro; existem `.velite/index.d.ts`, `.velite/projects.json` (2 entradas com `slug: "projeto-exemplo"`, `locale` `pt` e `en`) e arquivos em `public/static/`.

Testes negativos manuais (desfazer cada um depois):
1. Renomear `en.mdx` para `en.txt`, rodar `npx velite build`: a saída mostra `Projeto "projeto-exemplo" sem en.mdx`.
2. Apagar a linha `title:` de `pt.mdx`, rodar `npx velite build; echo "exit=$?"`: a saída aponta o campo `title` e termina com `exit=` diferente de 0.

- [ ] **Step 18: Criar `src/lib/projects.ts`**

Única porta de acesso aos projetos. Tudo que é passado a componentes cliente passa por `toSummary` (o `body` compilado não vai para o navegador).

```ts
import { projects as allProjects, type Project } from '#site/content';
import { findProject, selectFeatured, selectProjects } from './content/select';

export type { Project };
export type ProjectSummary = Pick<Project, 'slug' | 'title' | 'summary' | 'tags' | 'cover'>;

export function getProjects(locale: string): Project[] {
  return selectProjects(allProjects, locale);
}

export function getFeaturedProjects(locale: string): Project[] {
  return selectFeatured(allProjects, locale);
}

export function getProject(locale: string, slug: string): Project | undefined {
  return findProject(allProjects, locale, slug);
}

export function getProjectSlugs(): string[] {
  return [...new Set(allProjects.map((project) => project.slug))];
}

export function toSummary(project: Project): ProjectSummary {
  return {
    slug: project.slug,
    title: project.title,
    summary: project.summary,
    tags: project.tags,
    cover: project.cover,
  };
}
```

- [ ] **Step 19: Criar `src/components/mdx-content.tsx`**

O Velite entrega o MDX compilado como código; aqui ele vira componente React no servidor, durante o build.

```tsx
import * as runtime from 'react/jsx-runtime';
import { createElement, type ComponentType } from 'react';

// Executa código gerado a partir dos MDX do próprio repositório, só no servidor/build.
// Fronteira de confiança: o conteúdo de content/ precisa ser confiável (nunca MDX vindo de usuário).
function getMDXComponent(code: string): ComponentType {
  const fn = new Function(code);
  return fn({ ...runtime }).default as ComponentType;
}

export function MDXContent({ code }: { code: string }) {
  return <div className="mdx">{createElement(getMDXComponent(code))}</div>;
}
```

- [ ] **Step 20: Rodar todos os testes e o typecheck**

Run: `npm test && npx tsc --noEmit`
Expected: testes PASS; `tsc` sem erros.

- [ ] **Step 21: Commit**

```bash
git add velite.config.ts scripts content public/images public/og.png src/lib src/components/mdx-content.tsx
git commit -m "feat: add typed MDX project content with schema and locale validation" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 4: SEO base, tokens, tema, fontes e layout

**Files:**
- Create: `src/lib/site-config.ts`, `src/lib/seo.ts`, `src/lib/seo.test.ts`, `src/app/globals.css`, `src/app/fonts.ts`, `src/components/motion/lenis-store.ts`, `src/components/motion/smooth-scroll.tsx`, `src/components/providers.tsx`, `src/app/layout.tsx`, `src/app/not-found.tsx`, `src/app/[locale]/layout.tsx`, `src/app/[locale]/template.tsx`, `src/app/[locale]/page.tsx`

- [ ] **Step 1: Criar `src/lib/site-config.ts`**

A URL do site vem de `NEXT_PUBLIC_SITE_URL` (domínio próprio, quando houver). Sem ela, na Vercel, usa o domínio de produção do projeto (`VERCEL_PROJECT_PRODUCTION_URL`, que passa a ser o domínio próprio assim que ele for ligado ao projeto). Fora da Vercel, `localhost`.

```ts
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, '');
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return 'http://localhost:3000';
}

export const siteConfig = {
  name: 'Thiago Morais',
  url: resolveSiteUrl(),
  // PENDENTE (spec §13): e-mail de contato, WhatsApp (DDI+DDD+número, só dígitos) e perfis.
  email: 'contato@exemplo.com',
  whatsapp: '5500000000000',
  social: {
    linkedin: 'https://www.linkedin.com/in/seu-usuario',
    github: 'https://github.com/ThiagoMoraisAluno',
    instagram: 'https://www.instagram.com/seu-usuario',
  },
} as const;

export const mailtoUrl = `mailto:${siteConfig.email}`;
export const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}`;
```

- [ ] **Step 2: Escrever o teste dos helpers de SEO (falha)**

`src/lib/seo.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { buildAlternates, buildOpenGraph, localizedUrl } from './seo';

const base = 'https://site.test';

describe('localizedUrl', () => {
  it('builds the locale root without a trailing slash', () => {
    expect(localizedUrl(base, 'pt')).toBe('https://site.test/pt');
  });

  it('appends the path after the locale', () => {
    expect(localizedUrl(base, 'en', '/projetos/x')).toBe('https://site.test/en/projetos/x');
  });
});

describe('buildAlternates', () => {
  it('sets canonical to the current locale and lists every language', () => {
    expect(buildAlternates(base, 'en', '/projetos')).toEqual({
      canonical: 'https://site.test/en/projetos',
      languages: {
        'pt-BR': 'https://site.test/pt/projetos',
        en: 'https://site.test/en/projetos',
        'x-default': 'https://site.test/pt/projetos',
      },
    });
  });
});

describe('buildOpenGraph', () => {
  it('fills every field and uses the default image', () => {
    expect(
      buildOpenGraph({ base, siteName: 'Site', locale: 'pt', title: 'Título', description: 'Descrição' }),
    ).toEqual({
      type: 'website',
      siteName: 'Site',
      locale: 'pt_BR',
      url: 'https://site.test/pt',
      title: 'Título',
      description: 'Descrição',
      images: ['/og.png'],
    });
  });

  it('uses the page path and a custom image', () => {
    const og = buildOpenGraph({
      base,
      siteName: 'Site',
      locale: 'en',
      path: '/projetos/x',
      title: 'X',
      description: 'Y',
      image: '/static/cover.png',
    });
    expect(og.url).toBe('https://site.test/en/projetos/x');
    expect(og.locale).toBe('en_US');
    expect(og.images).toEqual(['/static/cover.png']);
  });
});
```

- [ ] **Step 3: Rodar e confirmar a falha**

Run: `npx vitest run src/lib/seo.test.ts`
Expected: FAIL — `Failed to resolve import "./seo"`.

- [ ] **Step 4: Implementar `src/lib/seo.ts`**

Funções puras (recebem a URL base) para serem testáveis. O `openGraph` de uma página substitui o do layout inteiro no Next, então toda página monta o objeto completo com `buildOpenGraph`.

```ts
import { LOCALE_META, routing, type Locale } from '@/i18n/routing';

export function localizedUrl(base: string, locale: string, path = ''): string {
  return `${base}/${locale}${path}`;
}

export function buildAlternates(base: string, locale: string, path = '') {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[LOCALE_META[l].htmlLang] = localizedUrl(base, l, path);
  languages['x-default'] = localizedUrl(base, routing.defaultLocale, path);
  return { canonical: localizedUrl(base, locale, path), languages };
}

type OpenGraphInput = {
  base: string;
  siteName: string;
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  image?: string;
};

export function buildOpenGraph({ base, siteName, locale, path = '', title, description, image = '/og.png' }: OpenGraphInput) {
  return {
    type: 'website' as const,
    siteName,
    locale: LOCALE_META[locale].ogLocale,
    url: localizedUrl(base, locale, path),
    title,
    description,
    images: [image],
  };
}
```

- [ ] **Step 5: Rodar e confirmar que passa**

Run: `npx vitest run src/lib/seo.test.ts`
Expected: PASS (5 tests).

- [ ] **Step 6: Criar `src/app/globals.css`**

Contém os tokens da referência, os dois temas, curvas, keyframes e os estilos que ficam mais claros em CSS do que em classes (header, hero, modal, 404, prosa do MDX).

Decisões registradas aqui:
- Os tokens do tema escuro ficam em `:root` e o claro em `.light`: sem JavaScript (o `next-themes` não roda) o site abre escuro, que é o padrão do spec.
- `--header-offset` é a única fonte do recuo do header: `scroll-padding-top` (âncoras, com e sem Lenis) e o topo do conteúdo fixo do detalhe do projeto.
- A rolagem suave nativa só vale quando o Lenis não está ativo (`html:not(.lenis)`), para os dois não disputarem o mesmo clique.
- Com movimento reduzido, nenhuma transição anima `transform`: escala, deslocamento e giro passam a ser instantâneos; cor e opacidade continuam.

```css
@import "tailwindcss";

/* O plano e o spec em docs/ têm nomes de classes; não devem gerar CSS. */
@source not "../../docs";

@custom-variant dark (&:where(.dark, .dark *));

@theme static {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
}

@theme inline {
  --color-primary: var(--primary);
  --color-secondary: var(--secondary);
  --color-tertiary: var(--tertiary);
  --color-bg: var(--bg);
  --color-fg: var(--fg);
  --color-fg-smooth: var(--fg-smooth);
  --color-fg-faint: var(--fg-faint);
  --color-ink: #131315;
  --color-paper: #fafafa;
  --font-display: var(--font-anybody), ui-sans-serif, system-ui, sans-serif;
  --font-label: var(--font-mohave), ui-sans-serif, system-ui, sans-serif;
  --font-sans: var(--font-outfit), ui-sans-serif, system-ui, sans-serif;
}

@theme {
  --animate-marquee: marquee 30s linear infinite;
  --animate-float: float 1s ease-in-out infinite alternate;
  --animate-rotate: rotate 4s linear infinite;
  --animate-shake: shake 0.4s ease infinite;
  --animate-calling: calling 2s ease infinite;
  --animate-page-in: page-in 300ms var(--ease-out) both;

  @keyframes marquee {
    to { transform: translateX(calc(-100% - var(--marquee-gap, 3rem))); }
  }
  @keyframes float {
    from { transform: translateY(0); }
    to { transform: translateY(-12px); }
  }
  @keyframes rotate {
    to { transform: rotate(360deg); }
  }
  @keyframes shake {
    0%, 100% { transform: translate(0, 0) rotate(0deg); }
    25% { transform: translate(-0.04em, 0.04em) rotate(-1deg); }
    50% { transform: translate(0.04em, -0.04em) rotate(1deg); }
    75% { transform: translate(-0.04em, -0.04em) rotate(0deg); }
  }
  @keyframes calling {
    0% { opacity: 1; transform: translateX(-6px); }
    60% { opacity: 1; transform: translateX(3px); }
    95% { opacity: 0; transform: translateX(10px); }
    100% { opacity: 0; transform: translateX(-6px); }
  }
  @keyframes page-in {
    from { opacity: 0; }
  }
}

@keyframes hero-in {
  from {
    opacity: 0;
    transform: translateY(16px);
    filter: blur(4px);
  }
}

@keyframes fade-in {
  from { opacity: 0; }
}

:root {
  --primary: #8aed13;
  --secondary: #5413ed;
  --tertiary: #4c4c64;
  --bg: #131315;
  --fg: #fafafa;
  --fg-smooth: rgba(251, 251, 255, 0.6);
  --fg-faint: rgba(251, 251, 255, 0.1);
  --focus: #8aed13;
  --header-offset: 7rem;
}

.light {
  --bg: #fafafa;
  --fg: #131315;
  --fg-smooth: rgba(12, 28, 37, 0.6);
  --fg-faint: rgba(12, 28, 37, 0.1);
  /* Verde sobre #fafafa não atinge 3:1, então no claro o anel de foco é escuro. */
  --focus: #131315;
}

@layer base {
  html {
    scroll-padding-top: var(--header-offset);
    color-scheme: dark;
  }
  html.light {
    color-scheme: light;
  }
  @media (prefers-reduced-motion: no-preference) {
    html:not(.lenis) {
      scroll-behavior: smooth;
    }
  }
  body {
    background-color: var(--bg);
    color: var(--fg);
    font-family: var(--font-outfit), ui-sans-serif, system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
    transition: background-color 300ms ease, color 300ms ease;
  }
  html.light body {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Cpath d='M40 0H0v40' fill='none' stroke='%230c1c25' stroke-opacity='.05'/%3E%3C/svg%3E");
  }
  :focus-visible {
    outline: 2px solid var(--focus);
    outline-offset: 3px;
  }
  ::selection {
    background: var(--primary);
    color: #131315;
  }
  html:has(.project-modal[open]) {
    overflow: hidden;
  }
}

@layer components {
  .skip-link {
    position: absolute;
    left: 1rem;
    top: -100px;
    z-index: 100;
    border-radius: 0.75rem;
    background: var(--primary);
    color: #131315;
    padding: 0.75rem 1rem;
    font-weight: 600;
  }
  .skip-link:focus {
    top: 1rem;
  }

  /* Header: some ao rolar para baixo, volta ao rolar para cima, vira pílula fora do topo. */
  .site-header {
    position: fixed;
    inset-inline: 0;
    top: 0;
    z-index: 50;
    padding: 1.5rem 1rem;
    transition: transform 500ms var(--ease-drawer);
  }
  .site-header[data-hidden="true"]:not(:focus-within) {
    transform: translateY(-100%);
    transition-duration: 350ms;
    transition-timing-function: var(--ease-out);
  }
  .site-header__bar {
    margin-inline: auto;
    display: flex;
    max-width: 1280px;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    border: 1px solid transparent;
    border-radius: 12px;
    padding: 0.5rem;
    transition:
      max-width 400ms var(--ease-out),
      background-color 400ms var(--ease-out),
      border-color 400ms var(--ease-out);
  }
  .site-header[data-scrolled="true"] .site-header__bar {
    max-width: 980px;
    background-color: var(--bg);
    border-color: var(--fg-faint);
  }

  /* Hero: entrada em sequência só com CSS (aparece sem esperar o JavaScript, bom para o LCP). */
  .hero-item {
    animation: hero-in 500ms var(--ease-out) both;
    animation-delay: calc(100ms + var(--i, 0) * 70ms);
  }

  /* 404 segue a referência: sem header, footer nem menu inferior. */
  body:has([data-page="not-found"]) :is(.site-header, .site-footer, .mobile-nav) {
    display: none;
  }

  /* Modal de projeto: <dialog> em tela cheia. */
  .project-modal {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: 0;
    border: 0;
    background: var(--bg);
    color: var(--fg);
    overflow-y: auto;
    overscroll-behavior: contain;
    opacity: 1;
    transform: translateY(0);
    transition:
      opacity 400ms var(--ease-drawer),
      transform 400ms var(--ease-drawer);
  }
  .project-modal[data-closing] {
    opacity: 0;
    transform: translateY(24px);
    transition-duration: 250ms;
    transition-timing-function: var(--ease-out);
  }
  .project-modal::backdrop {
    background: rgb(0 0 0 / 0.6);
    transition: opacity 300ms ease;
  }
  .project-modal[data-closing]::backdrop {
    opacity: 0;
  }

  /* Prosa dos cases em MDX. */
  .mdx {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    line-height: 1.7;
    color: var(--fg-smooth);
  }
  .mdx h2,
  .mdx h3 {
    margin-top: 1rem;
    font-family: var(--font-anybody), ui-sans-serif, system-ui, sans-serif;
    font-weight: 700;
    color: var(--fg);
    line-height: 1.2;
  }
  .mdx h2 { font-size: 1.5rem; }
  .mdx h3 { font-size: 1.25rem; }
  .mdx strong { color: var(--fg); }
  .mdx ul { list-style: disc; padding-left: 1.25rem; }
  .mdx a { color: var(--fg); text-decoration: underline; text-decoration-color: var(--primary); text-underline-offset: 4px; }
}

@starting-style {
  .project-modal[open] {
    opacity: 0;
    transform: translateY(24px);
  }
  .project-modal[open]::backdrop {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  /* Política global: sem movimento animado; cor e opacidade continuam suaves. */
  *,
  *::before,
  *::after {
    transition-property: color, background-color, border-color, opacity, box-shadow !important;
  }
  .hero-item {
    animation-name: fade-in;
  }
  .project-modal,
  .project-modal[data-closing] {
    transform: none;
  }
}
```

- [ ] **Step 7: Criar `src/app/fonts.ts`**

```ts
import { Anybody, Mohave, Outfit } from 'next/font/google';

export const anybody = Anybody({ subsets: ['latin'], variable: '--font-anybody', display: 'swap' });
export const mohave = Mohave({ subsets: ['latin'], variable: '--font-mohave', display: 'swap' });
export const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' });
```

- [ ] **Step 8: Criar `src/components/motion/lenis-store.ts`**

Guarda a instância do Lenis para o modal pausar o scroll da página.

```ts
import type Lenis from 'lenis';

let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null): void {
  instance = lenis;
}

export function getLenis(): Lenis | null {
  return instance;
}
```

- [ ] **Step 9: Criar `src/components/motion/smooth-scroll.tsx`**

Componente sem markup: liga o Lenis só quando o usuário não pediu movimento reduzido. Toque usa o scroll nativo (padrão do Lenis). Com `anchors: true` os links `#secao` rolam suave; o recuo do header vem do `scroll-padding-top` (o Lenis já o desconta, então não passar `offset`).

```tsx
'use client';

import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { useEffect } from 'react';
import { setLenis } from './lenis-store';

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({ lerp: 0.1, autoRaf: true, anchors: true });
    setLenis(lenis);

    return () => {
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
```

- [ ] **Step 10: Criar `src/components/providers.tsx`**

`reducedMotion="user"` faz o Motion trocar movimento por fade quando o sistema pede movimento reduzido.

Aviso esperado em dev: com React 19 o `next-themes` 0.4.6 gera no console "Encountered a script tag while rendering React component". É um problema conhecido da biblioteca (pacocoursey/next-themes#385) e o tema funciona. Não tentar "corrigir".

```tsx
'use client';

import { MotionConfig } from 'motion/react';
import { ThemeProvider } from 'next-themes';
import type { ReactNode } from 'react';
import { SmoothScroll } from './motion/smooth-scroll';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <MotionConfig reducedMotion="user">
        <SmoothScroll />
        {children}
      </MotionConfig>
    </ThemeProvider>
  );
}
```

- [ ] **Step 11: Criar `src/app/layout.tsx` (passthrough)**

O layout real com `<html>` fica em `[locale]`. Este existe porque o `not-found.tsx` raiz exige um layout raiz.

```tsx
import type { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
```

- [ ] **Step 12: Criar `src/app/not-found.tsx`**

Só aparece para caminhos que não passam pelo proxy (ex.: arquivo inexistente com extensão).

```tsx
import './globals.css';

export default function RootNotFound() {
  return (
    <html lang="pt-BR">
      <body className="flex min-h-svh flex-col items-center justify-center gap-6 text-center">
        <h1 className="text-6xl font-bold">404</h1>
        <a href="/pt" className="underline decoration-primary underline-offset-4">
          Voltar ao início
        </a>
      </body>
    </html>
  );
}
```

- [ ] **Step 13: Criar `src/app/[locale]/layout.tsx` (versão inicial)**

- `data-scroll-behavior="smooth"`: no Next 16 é o que faz o roteador desligar a rolagem suave durante a troca de página (senão a nova página "rola" até o topo).
- O `<noscript>` garante que o conteúdo com animação de entrada (Motion) fique visível sem JavaScript.

```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import { Providers } from '@/components/providers';
import { LOCALE_META, routing } from '@/i18n/routing';
import { buildOpenGraph } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';
import { anybody, mohave, outfit } from '../fonts';
import '../globals.css';

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t('title'), template: `%s · ${siteConfig.name}` },
    description: t('description'),
    openGraph: buildOpenGraph({
      base: siteConfig.url,
      siteName: siteConfig.name,
      locale,
      title: t('title'),
      description: t('description'),
    }),
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations('Nav');

  return (
    <html
      lang={LOCALE_META[locale].htmlLang}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${anybody.variable} ${mohave.variable} ${outfit.variable}`}
    >
      <body>
        <noscript>
          <style>{'[data-reveal],[data-reveal] [style]{opacity:1!important;transform:none!important;filter:none!important}'}</style>
        </noscript>
        <NextIntlClientProvider>
          <Providers>
            <a href="#conteudo" className="skip-link">
              {t('skip')}
            </a>
            <main id="conteudo">{children}</main>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 14: Criar `src/app/[locale]/template.tsx`**

```tsx
import type { ReactNode } from 'react';

export default function Template({ children }: { children: ReactNode }) {
  return <div className="motion-safe:animate-page-in">{children}</div>;
}
```

- [ ] **Step 15: Criar `src/app/[locale]/page.tsx` (provisória)**

```tsx
import { getTranslations, setRequestLocale } from 'next-intl/server';

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Hero');

  return (
    <section className="flex min-h-svh items-center justify-center">
      <h1 className="font-display text-6xl font-bold">{t('titleLine1')}</h1>
    </section>
  );
}
```

- [ ] **Step 16: Build de produção**

Run: `npm run build`
Expected: build conclui; a saída lista `/[locale]` com `pt` e `en` como estáticas (● ou ○).

- [ ] **Step 17: Conferir no navegador**

Run: `npm run start` e abrir `http://localhost:3000`.
Expected: redireciona para `/pt` (ou `/en` conforme o idioma do navegador); fundo `#131315`, título "Desenvolvedor Fullstack" na fonte Anybody; `/en` mostra "Fullstack Developer". No código-fonte, `og:url` e `og:locale` preenchidos. Parar o servidor (Ctrl+C).

- [ ] **Step 18: Lint e typecheck**

Run: `npm run lint && npm run typecheck`
Expected: sem erros.

- [ ] **Step 19: Commit**

O `tsconfig.json` entra porque o Next pode ter ajustado o arquivo no primeiro build.

```bash
git add tsconfig.json src/app src/lib/site-config.ts src/lib/seo.ts src/lib/seo.test.ts src/components/motion src/components/providers.tsx
git commit -m "feat: add SEO helpers, design tokens, themes, fonts and localized layout" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 5: Primitivos de UI, redes e stack

**Files:**
- Create: `src/components/ui/button.ts`, `src/components/ui/tag.tsx`, `src/components/ui/container.tsx`, `src/components/ui/section-label.tsx`, `src/components/ui/logo.tsx`, `src/lib/social.ts`, `src/lib/stack.ts`

- [ ] **Step 1: Criar `src/components/ui/button.ts`**

Só classes: o mesmo visual vai em `<a>`, `<Link>` e `<button>`. A sombra sólida de 8px some ao pressionar e o botão desce 8px, como uma tecla. O `mb-2` reserva o espaço da sombra.

```ts
type ButtonVariant = 'primary' | 'inverse';

const base =
  'group mb-2 inline-flex items-center gap-3 rounded-xl border-2 px-6 py-3 font-label text-base font-semibold uppercase tracking-wide transition-[transform,box-shadow] duration-120 ease-out active:translate-y-2 active:shadow-none';

const variants: Record<ButtonVariant, string> = {
  primary: 'border-fg bg-bg text-fg shadow-[0_8px_0_0_var(--fg)]',
  inverse: 'border-ink bg-ink text-paper shadow-[0_8px_0_0_rgba(19,19,21,0.35)]',
};

export function buttonClasses(variant: ButtonVariant = 'primary', extra = ''): string {
  return [base, variants[variant], extra].filter(Boolean).join(' ');
}

/** Classe do ícone de seta dentro do botão: faz o loop "calling" no hover. */
export const buttonIconClasses = 'size-5 group-hover:motion-safe:animate-calling';
```

- [ ] **Step 2: Criar `src/components/ui/tag.tsx`**

```tsx
import type { ReactNode } from 'react';

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-lg border border-primary px-2 py-1 font-label text-xs font-semibold uppercase leading-none tracking-wide">
      {children}
    </span>
  );
}
```

- [ ] **Step 3: Criar `src/components/ui/container.tsx`**

```tsx
import type { ReactNode } from 'react';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-5 md:px-10 ${className}`}>{children}</div>;
}
```

- [ ] **Step 4: Criar `src/components/ui/section-label.tsx`**

`as` permite usar o rótulo como título quando a seção não tem outro (ex.: faixa de stack).

```tsx
import type { ReactNode } from 'react';

type Props = { children: ReactNode; className?: string; as?: 'p' | 'h2' };

export function SectionLabel({ children, className = '', as: Tag = 'p' }: Props) {
  return <Tag className={`font-label text-lg uppercase tracking-wider text-fg-smooth ${className}`}>{children}</Tag>;
}
```

- [ ] **Step 5: Criar `src/components/ui/logo.tsx`**

Marca provisória (PENDENTE spec §13: logo própria).

```tsx
export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <rect x="1.5" y="1.5" width="37" height="37" rx="10" fill="none" stroke="currentColor" strokeWidth="3" />
      <text
        x="20"
        y="27"
        textAnchor="middle"
        fontFamily="var(--font-mohave), sans-serif"
        fontSize="18"
        fontWeight="700"
        fill="currentColor"
      >
        TM
      </text>
    </svg>
  );
}
```

- [ ] **Step 6: Criar `src/lib/social.ts`**

```ts
import type { IconType } from 'react-icons';
import { FaLinkedin } from 'react-icons/fa6';
import { SiGithub, SiInstagram, SiWhatsapp } from 'react-icons/si';
import { siteConfig, whatsappUrl } from './site-config';

export type SocialKey = 'linkedin' | 'github' | 'instagram' | 'whatsapp';

export const SOCIAL_LINKS: ReadonlyArray<{ key: SocialKey; href: string; Icon: IconType }> = [
  { key: 'linkedin', href: siteConfig.social.linkedin, Icon: FaLinkedin },
  { key: 'github', href: siteConfig.social.github, Icon: SiGithub },
  { key: 'instagram', href: siteConfig.social.instagram, Icon: SiInstagram },
  { key: 'whatsapp', href: whatsappUrl, Icon: SiWhatsapp },
];
```

- [ ] **Step 7: Criar `src/lib/stack.ts`**

`featured: true` entra na faixa animada; a lista completa vai para o grid do Sobre.

```ts
import type { IconType } from 'react-icons';
import {
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiJavascript,
  SiN8n,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si';

export type StackItem = { name: string; Icon: IconType; featured: boolean };

// PENDENTE (spec §13): ajustar para a stack real do Thiago.
export const STACK: readonly StackItem[] = [
  { name: 'Next.js', Icon: SiNextdotjs, featured: true },
  { name: 'React', Icon: SiReact, featured: true },
  { name: 'TypeScript', Icon: SiTypescript, featured: true },
  { name: 'Node.js', Icon: SiNodedotjs, featured: true },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, featured: true },
  { name: 'PostgreSQL', Icon: SiPostgresql, featured: true },
  { name: 'Prisma', Icon: SiPrisma, featured: true },
  { name: 'Docker', Icon: SiDocker, featured: true },
  { name: 'n8n', Icon: SiN8n, featured: true },
  { name: 'Vercel', Icon: SiVercel, featured: true },
  { name: 'JavaScript', Icon: SiJavascript, featured: false },
  { name: 'Express', Icon: SiExpress, featured: false },
  { name: 'Python', Icon: SiPython, featured: false },
  { name: 'Git', Icon: SiGit, featured: false },
  { name: 'GitHub', Icon: SiGithub, featured: false },
  { name: 'Figma', Icon: SiFigma, featured: false },
];

export const FEATURED_STACK = STACK.filter((item) => item.featured);
```

- [ ] **Step 8: Typecheck**

Run: `npm run typecheck`
Expected: sem erros. Se algum ícone não existir na versão instalada do `react-icons`, trocar pelo nome atual (ver Convenções) ou remover o item.

- [ ] **Step 9: Commit**

```bash
git add src/components/ui src/lib/social.ts src/lib/stack.ts
git commit -m "feat: add UI primitives, social links and stack list" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 6: Estado do header e Reveal

**Files:**
- Create: `src/lib/header-state.ts`, `src/lib/header-state.test.ts`, `src/hooks/use-header-state.ts`, `src/components/motion/reveal.tsx`

- [ ] **Step 1: Escrever o teste que falha**

`src/lib/header-state.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { DIRECTION_DELTA, SCROLLED_THRESHOLD, nextHeaderState, type HeaderState } from './header-state';

const top: HeaderState = { hidden: false, scrolled: false };
const below = SCROLLED_THRESHOLD + 200;

describe('nextHeaderState', () => {
  it('stays visible and not scrolled near the top', () => {
    expect(nextHeaderState(top, 0, SCROLLED_THRESHOLD)).toBe(top);
  });

  it('marks scrolled after the threshold', () => {
    expect(nextHeaderState(top, 0, below).scrolled).toBe(true);
  });

  it('hides when scrolling down more than the delta', () => {
    const state = { hidden: false, scrolled: true };
    expect(nextHeaderState(state, below, below + DIRECTION_DELTA + 1)).toEqual({ hidden: true, scrolled: true });
  });

  it('shows again when scrolling up more than the delta', () => {
    const state = { hidden: true, scrolled: true };
    expect(nextHeaderState(state, below, below - DIRECTION_DELTA - 1)).toEqual({ hidden: false, scrolled: true });
  });

  it('ignores movements smaller than the delta', () => {
    const state = { hidden: true, scrolled: true };
    expect(nextHeaderState(state, below, below - 2)).toBe(state);
  });

  it('always shows when back at the top, even scrolling down', () => {
    const state = { hidden: true, scrolled: true };
    expect(nextHeaderState(state, 0, 10)).toEqual({ hidden: false, scrolled: false });
  });

  it('returns the same object when nothing changes', () => {
    const state = { hidden: false, scrolled: true };
    expect(nextHeaderState(state, below, below)).toBe(state);
  });
});
```

- [ ] **Step 2: Rodar e confirmar a falha**

Run: `npx vitest run src/lib/header-state.test.ts`
Expected: FAIL — `Failed to resolve import "./header-state"`.

- [ ] **Step 3: Implementar `src/lib/header-state.ts`**

```ts
export type HeaderState = { hidden: boolean; scrolled: boolean };

/** Acima disso (px) o header vira pílula e pode se esconder. */
export const SCROLLED_THRESHOLD = 80;
/** Movimento mínimo (px) para trocar de direção, evita tremedeira. */
export const DIRECTION_DELTA = 8;

export function nextHeaderState(prev: HeaderState, lastY: number, y: number): HeaderState {
  const scrolled = y > SCROLLED_THRESHOLD;
  let hidden = prev.hidden;

  if (!scrolled) hidden = false;
  else if (y - lastY > DIRECTION_DELTA) hidden = true;
  else if (lastY - y > DIRECTION_DELTA) hidden = false;

  if (hidden === prev.hidden && scrolled === prev.scrolled) return prev;
  return { hidden, scrolled };
}
```

- [ ] **Step 4: Rodar e confirmar que passa**

Run: `npx vitest run src/lib/header-state.test.ts`
Expected: PASS (7 tests).

- [ ] **Step 5: Criar `src/hooks/use-header-state.ts`**

Lê o scroll uma vez por frame. `lastY` só avança quando o movimento passa do delta, para que pequenas rolagens somadas também contem.

```ts
'use client';

import { useEffect, useState } from 'react';
import { DIRECTION_DELTA, SCROLLED_THRESHOLD, nextHeaderState, type HeaderState } from '@/lib/header-state';

export function useHeaderState(): HeaderState {
  const [state, setState] = useState<HeaderState>({ hidden: false, scrolled: false });

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      // Captura o valor: o React pode rodar o updater depois que `lastY` já mudou.
      const fromY = lastY;
      setState((prev) => nextHeaderState(prev, fromY, y));
      if (Math.abs(y - lastY) > DIRECTION_DELTA || y <= SCROLLED_THRESHOLD) lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return state;
}
```

- [ ] **Step 6: Criar `src/components/motion/reveal.tsx`**

Entrada ao rolar: uma vez só, quando o elemento já entrou 100px na tela (`margin: '-100px'`). `data-reveal` liga o fallback `<noscript>` do layout.

```tsx
'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 7: Testes, lint e typecheck**

Run: `npm test && npm run lint && npm run typecheck`
Expected: tudo verde.

- [ ] **Step 8: Commit**

```bash
git add src/lib/header-state.ts src/lib/header-state.test.ts src/hooks src/components/motion/reveal.tsx
git commit -m "feat: add header scroll state and reveal animation" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 7: Header, tema, idioma, menu mobile e footer

**Files:**
- Create: `src/components/layout/nav-items.ts`, `src/components/layout/section-link.tsx`, `src/components/layout/theme-toggle.tsx`, `src/components/layout/locale-switcher.tsx`, `src/components/layout/header.tsx`, `src/components/layout/mobile-nav.tsx`, `src/components/layout/footer.tsx`
- Modify: `src/app/[locale]/layout.tsx`

- [ ] **Step 1: Criar `src/components/layout/nav-items.ts`**

```ts
import { Briefcase, FolderOpen, House, Mail, User, type LucideIcon } from 'lucide-react';

export type NavKey = 'home' | 'projects' | 'about' | 'services' | 'contact';

export const NAV_ITEMS: ReadonlyArray<{ key: NavKey; anchor: string; Icon: LucideIcon }> = [
  { key: 'home', anchor: 'inicio', Icon: House },
  { key: 'projects', anchor: 'projetos', Icon: FolderOpen },
  { key: 'about', anchor: 'sobre', Icon: User },
  { key: 'services', anchor: 'servicos', Icon: Briefcase },
  { key: 'contact', anchor: 'contato', Icon: Mail },
];
```

- [ ] **Step 2: Criar `src/components/layout/section-link.tsx`**

Link para uma seção da home. Na home é uma âncora simples (o Lenis rola suave); fora dela leva para `/<locale>#secao`. O `href` em objeto evita `/pt/#secao` (com barra), que geraria um redirect quando aberto em nova aba.

```tsx
'use client';

import type { ReactNode } from 'react';
import { Link, usePathname } from '@/i18n/navigation';

type Props = { anchor: string; className?: string; 'aria-label'?: string; children: ReactNode };

export function SectionLink({ anchor, children, ...rest }: Props) {
  const isHome = usePathname() === '/';

  if (isHome) {
    return (
      <a href={`#${anchor}`} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={{ pathname: '/', hash: anchor }} {...rest}>
      {children}
    </Link>
  );
}
```

Se o `typecheck` recusar o `href` em objeto, usar ``href={`/#${anchor}`}`` e registrar o motivo no relatório.

- [ ] **Step 3: Criar `src/components/layout/theme-toggle.tsx`**

Os ícones trocam por CSS (`dark:`), então o HTML do servidor e do cliente são iguais.

```tsx
'use client';

import { Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const t = useTranslations('Theme');
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}
      aria-label={t('toggle')}
      className="grid size-10 place-items-center rounded-full border border-fg-faint transition-transform duration-120 ease-out hover:border-primary active:scale-95"
    >
      <Sun className="hidden size-5 dark:block" aria-hidden />
      <Moon className="block size-5 dark:hidden" aria-hidden />
    </button>
  );
}
```

- [ ] **Step 4: Criar `src/components/layout/locale-switcher.tsx`**

Padrão "disclosure" (botão + lista controlada), não menu ARIA. O rótulo acessível contém o texto visível (`Idioma: PT`). Abre a partir do canto do gatilho (180ms) e fecha mais rápido (120ms); fecha com Esc e clique fora. A troca usa `replace` (não empilha histórico) e mantém a página e, se houver, o `#hash`.

```tsx
'use client';

import { ChevronDown } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';

export function LocaleSwitcher() {
  const t = useTranslations('Locale');
  const current = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const listId = useId();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const onSelect = (event: MouseEvent<HTMLAnchorElement>, locale: Locale) => {
    setOpen(false);
    const { hash } = window.location;
    if (hash) {
      event.preventDefault();
      router.replace(`${pathname}${hash}`, { locale });
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label={`${t('label')}: ${current.toUpperCase()}`}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 items-center gap-1 rounded-full border border-fg-faint px-3 font-label text-sm uppercase transition-transform duration-120 ease-out hover:border-primary active:scale-95"
      >
        {current}
        <ChevronDown className="size-4" aria-hidden />
      </button>
      <ul
        id={listId}
        data-open={open}
        inert={!open}
        className="absolute right-0 top-full mt-2 min-w-36 origin-top-right rounded-xl border border-fg-faint bg-bg p-1 shadow-lg transition-[opacity,transform] duration-180 ease-out data-[open=false]:pointer-events-none data-[open=false]:scale-[0.96] data-[open=false]:opacity-0 data-[open=false]:duration-120"
      >
        {routing.locales.map((locale) => (
          <li key={locale}>
            <Link
              href={pathname}
              locale={locale}
              replace
              aria-current={locale === current ? 'true' : undefined}
              onClick={(event) => onSelect(event, locale)}
              className="block rounded-lg px-3 py-2 text-sm hover:bg-fg-faint aria-[current=true]:font-semibold dark:aria-[current=true]:text-primary"
            >
              {t(locale)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

Contraste: no tema claro o idioma atual é marcado por peso (verde sobre `#fafafa` não passa AA para texto); no escuro, pela cor `primary`.

- [ ] **Step 5: Criar `src/components/layout/header.tsx`**

```tsx
'use client';

import { useTranslations } from 'next-intl';
import { Logo } from '@/components/ui/logo';
import { useHeaderState } from '@/hooks/use-header-state';
import { LocaleSwitcher } from './locale-switcher';
import { NAV_ITEMS } from './nav-items';
import { SectionLink } from './section-link';
import { ThemeToggle } from './theme-toggle';

const navLinkClasses =
  'relative font-label text-sm uppercase tracking-wide text-fg-smooth transition-colors duration-200 hover:text-fg after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100';

export function Header() {
  const t = useTranslations('Nav');
  const { hidden, scrolled } = useHeaderState();

  return (
    <header className="site-header" data-hidden={hidden} data-scrolled={scrolled}>
      <div className="site-header__bar">
        <SectionLink anchor="inicio" aria-label={t('home')} className="text-fg">
          <Logo className="size-10" />
        </SectionLink>

        <nav aria-label={t('label')} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map(({ key, anchor }) => (
              <li key={key}>
                <SectionLink anchor={anchor} className={navLinkClasses}>
                  {t(key)}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <LocaleSwitcher />
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 6: Criar `src/components/layout/mobile-nav.tsx`**

Fica fora do `<header>`: um `position: fixed` dentro de um elemento com `transform` passaria a ser relativo a ele. A classe `mobile-nav` é usada pela 404 para esconder o menu.

```tsx
'use client';

import { useTranslations } from 'next-intl';
import { NAV_ITEMS } from './nav-items';
import { SectionLink } from './section-link';

export function MobileNav() {
  const t = useTranslations('Nav');

  return (
    <nav
      aria-label={t('label')}
      className="mobile-nav fixed inset-x-0 bottom-0 z-40 border-t border-fg-faint bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="grid grid-cols-5">
        {NAV_ITEMS.map(({ key, anchor, Icon }) => (
          <li key={key}>
            <SectionLink anchor={anchor} className="flex flex-col items-center gap-1 py-3 text-fg-smooth active:text-fg">
              <Icon className="size-5" aria-hidden />
              <span className="font-label text-[0.7rem] uppercase">{t(key)}</span>
            </SectionLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
```

- [ ] **Step 7: Criar `src/components/layout/footer.tsx`**

O ano é calculado no módulo (fora do render, exigência da regra `react-hooks/purity`). Como as páginas são estáticas, ele fica fixo no ano do build: um novo deploy atualiza.

```tsx
import { useTranslations } from 'next-intl';
import { Container } from '@/components/ui/container';
import { siteConfig } from '@/lib/site-config';

const YEAR = new Date().getFullYear();

export function Footer() {
  const t = useTranslations('Footer');

  return (
    <footer className="site-footer border-t border-fg-faint py-8 pb-24 md:pb-8">
      <Container className="flex flex-col items-center justify-between gap-2 text-sm text-fg-smooth md:flex-row">
        <p>{t('credit')}</p>
        <p>
          © {YEAR} {siteConfig.name}
        </p>
      </Container>
    </footer>
  );
}
```

- [ ] **Step 8: Atualizar `src/app/[locale]/layout.tsx`**

Substituir o arquivo inteiro:

```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { MobileNav } from '@/components/layout/mobile-nav';
import { Providers } from '@/components/providers';
import { LOCALE_META, routing } from '@/i18n/routing';
import { buildOpenGraph } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';
import { anybody, mohave, outfit } from '../fonts';
import '../globals.css';

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t('title'), template: `%s · ${siteConfig.name}` },
    description: t('description'),
    openGraph: buildOpenGraph({
      base: siteConfig.url,
      siteName: siteConfig.name,
      locale,
      title: t('title'),
      description: t('description'),
    }),
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations('Nav');

  return (
    <html
      lang={LOCALE_META[locale].htmlLang}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${anybody.variable} ${mohave.variable} ${outfit.variable}`}
    >
      <body>
        <noscript>
          <style>{'[data-reveal],[data-reveal] [style]{opacity:1!important;transform:none!important;filter:none!important}'}</style>
        </noscript>
        <NextIntlClientProvider>
          <Providers>
            <a href="#conteudo" className="skip-link">
              {t('skip')}
            </a>
            <Header />
            <main id="conteudo">{children}</main>
            <Footer />
            <MobileNav />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 9: Lint, typecheck e conferência visual**

Run: `npm run lint && npm run typecheck && npm run dev`
Abrir `http://localhost:3000/pt` e conferir:
- Header com logo, 5 links (desktop), botão de tema e seletor `PT`.
- Alternar tema muda fundo e texto em 300ms; recarregar mantém o tema.
- Seletor abre/fecha (Esc e clique fora); "English" leva a `/en` e o botão Voltar do navegador não volta para `/pt`.
- Largura < 768px: links do header somem e a barra inferior aparece.
Parar o servidor.

- [ ] **Step 10: Commit**

```bash
git add src/components/layout "src/app/[locale]/layout.tsx"
git commit -m "feat: add header, theme toggle, locale switcher, mobile nav and footer" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 8: Hero

**Files:**
- Create: `src/components/sections/hero.tsx`
- Modify: `src/app/[locale]/page.tsx`

- [ ] **Step 1: Criar `src/components/sections/hero.tsx`**

Entrada em sequência: avatar e saudação, depois cada linha do título, depois o botão. 500ms `ease-out`, 70ms entre itens, uma vez só. É feita com CSS (classe `.hero-item` + `--i` com a posição na sequência, definidas na Task 4), não com Motion: assim o título aparece logo na primeira pintura, sem esperar o JavaScript, o que protege o LCP. Com movimento reduzido vira só fade. O componente fica Server Component.

```tsx
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import type { CSSProperties } from 'react';
import { buttonClasses, buttonIconClasses } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

/** Posição do item na sequência de entrada do hero. */
const step = (i: number) => ({ '--i': i }) as CSSProperties;

export function Hero() {
  const t = useTranslations('Hero');

  return (
    <section id="inicio" className="flex min-h-svh items-center pb-20 pt-36">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
          <div className="hero-item flex flex-col gap-4" style={step(0)}>
            <Image
              src="/images/avatar.png"
              alt={t('avatarAlt')}
              width={72}
              height={72}
              loading="eager"
              className="size-18 rounded-full border-2 border-fg object-cover"
            />
            <p className="font-label text-2xl uppercase leading-tight">{t('greeting')}</p>
          </div>

          <div>
            <h1 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] font-bold leading-[1.02] tracking-tight">
              <span className="hero-item block" style={step(1)}>
                {t('titleLine1')}
              </span>
              <span className="hero-item block" style={step(2)}>
                {t('titleLine2')}
              </span>
            </h1>
            <div className="hero-item mt-10" style={step(3)}>
              <a href="#servicos" className={buttonClasses()}>
                {t('cta')}
                <ArrowRight className={buttonIconClasses} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Atualizar `src/app/[locale]/page.tsx`**

```tsx
import { setRequestLocale } from 'next-intl/server';
import { Hero } from '@/components/sections/hero';

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
    </>
  );
}
```

- [ ] **Step 3: Conferir**

Run: `npm run lint && npm run typecheck && npm run dev`
Em `/pt`: avatar e saudação entram primeiro, título linha por linha, botão por último; pressionar o botão faz ele descer como tecla; hover na seta faz o loop. Desligar o JavaScript no DevTools e recarregar: a entrada acontece igual. Com "Emular prefers-reduced-motion: reduce" no DevTools (Rendering), só fade. Parar o servidor.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/hero.tsx "src/app/[locale]/page.tsx"
git commit -m "feat: add hero section with staggered CSS entrance" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 9: Card de projeto e carrossel "Últimos trabalhos"

**Files:**
- Create: `src/components/project/project-card.tsx`, `src/components/sections/latest-works.tsx`
- Modify: `src/app/[locale]/page.tsx`

- [ ] **Step 1: Criar `src/components/project/project-card.tsx`**

Mesmo conteúdo do card da referência: o resumo do projeto como título do card, o nome do projeto como rótulo em caixa alta e as tags. O cliente aparece só no detalhe. `headingLevel` mantém a hierarquia de títulos (h3 na home, abaixo do h2 da seção; h2 em `/projetos`, abaixo do h1). `scroll={false}` mantém a posição da página ao abrir o modal. `preload` só para o primeiro card visível sem rolar (não usar na home: o carrossel fica abaixo do hero).

```tsx
import Image from 'next/image';
import { Tag } from '@/components/ui/tag';
import { Link } from '@/i18n/navigation';
import type { ProjectSummary } from '@/lib/projects';

type Props = {
  project: ProjectSummary;
  sizes: string;
  headingLevel: 'h2' | 'h3';
  preload?: boolean;
};

export function ProjectCard({ project, sizes, headingLevel: Heading, preload = false }: Props) {
  return (
    <article className="group flex h-full flex-col gap-4">
      <Link href={`/projetos/${project.slug}`} scroll={false} className="flex flex-col gap-4 rounded-xl">
        <div className="overflow-hidden rounded-xl border border-fg-faint transition-colors duration-400 ease-out group-hover:border-primary">
          <Image
            src={project.cover}
            alt=""
            sizes={sizes}
            preload={preload}
            placeholder="blur"
            className="aspect-[4/3] w-full object-cover transition-transform duration-400 ease-out group-hover:scale-[1.04]"
          />
        </div>
        <Heading className="font-display text-xl font-bold leading-snug">{project.summary}</Heading>
        <p className="font-label text-sm uppercase tracking-wide text-fg-smooth">{project.title}</p>
      </Link>
      <ul className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>
    </article>
  );
}
```

- [ ] **Step 2: Criar `src/components/sections/latest-works.tsx`**

O estado do Embla é lido com `useSyncExternalStore` (sem `setState` dentro de efeito). Setas e bullets só aparecem quando há mais cards do que cabem. Bullets: inativo em `fg-smooth` e ativo em `fg` no claro / `primary` no escuro, para terem contraste de componente (3:1) nos dois temas.

```tsx
'use client';

import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useCallback, useSyncExternalStore } from 'react';
import { Reveal } from '@/components/motion/reveal';
import { ProjectCard } from '@/components/project/project-card';
import { buttonClasses, buttonIconClasses } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Link } from '@/i18n/navigation';
import type { ProjectSummary } from '@/lib/projects';

const SLIDE_SIZES = '(min-width: 1024px) 40vw, (min-width: 768px) 48vw, 85vw';
const arrowClasses =
  'grid size-12 place-items-center rounded-xl border-2 border-fg bg-bg shadow-[0_6px_0_0_var(--fg)] transition-[transform,box-shadow] duration-120 ease-out active:translate-y-1.5 active:shadow-none disabled:opacity-30';

export function LatestWorks({ projects }: { projects: ProjectSummary[] }) {
  const t = useTranslations('Works');
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps' });

  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!emblaApi) return () => {};
      emblaApi.on('select', onChange).on('reInit', onChange);
      return () => {
        emblaApi.off('select', onChange).off('reInit', onChange);
      };
    },
    [emblaApi],
  );

  const canPrev = useSyncExternalStore(subscribe, () => emblaApi?.canScrollPrev() ?? false, () => false);
  const canNext = useSyncExternalStore(subscribe, () => emblaApi?.canScrollNext() ?? false, () => false);
  const selected = useSyncExternalStore(subscribe, () => emblaApi?.selectedScrollSnap() ?? 0, () => 0);
  const snapCount = useSyncExternalStore(subscribe, () => emblaApi?.scrollSnapList().length ?? 0, () => 0);
  const hasNav = canPrev || canNext;

  return (
    <section id="projetos" className="relative py-24">
      <Container className="relative lg:pl-24">
        <h2 className="mb-10 text-center font-display text-4xl font-bold uppercase lg:absolute lg:left-10 lg:top-0 lg:mb-0 lg:rotate-180 lg:[writing-mode:vertical-rl]">
          {t('title')}
        </h2>

        <Reveal>
          <div ref={emblaRef} className="overflow-hidden">
            <ul className="flex gap-6">
              {projects.map((project) => (
                <li key={project.slug} className="min-w-0 shrink-0 grow-0 basis-[85%] md:basis-[48%] lg:basis-[40%]">
                  <ProjectCard project={project} sizes={SLIDE_SIZES} headingLevel="h3" />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          {hasNav ? (
            <div className="flex items-center gap-4">
              <button type="button" onClick={() => emblaApi?.scrollPrev()} disabled={!canPrev} aria-label={t('previous')} className={arrowClasses}>
                <ArrowLeft className="size-5" aria-hidden />
              </button>
              <ol className="flex items-center gap-2">
                {Array.from({ length: snapCount }, (_, index) => (
                  <li key={index}>
                    <button
                      type="button"
                      onClick={() => emblaApi?.scrollTo(index)}
                      aria-label={t('goTo', { index: index + 1 })}
                      aria-current={index === selected ? 'true' : undefined}
                      className="h-2 w-2 rounded-full bg-fg-smooth transition-[width,background-color] duration-300 ease-out aria-[current=true]:w-10 aria-[current=true]:bg-fg dark:aria-[current=true]:bg-primary"
                    />
                  </li>
                ))}
              </ol>
              <button type="button" onClick={() => emblaApi?.scrollNext()} disabled={!canNext} aria-label={t('next')} className={arrowClasses}>
                <ArrowRight className="size-5" aria-hidden />
              </button>
            </div>
          ) : (
            <span />
          )}
          <Link href="/projetos" className={buttonClasses()}>
            {t('seeMore')}
            <ArrowRight className={buttonIconClasses} aria-hidden />
          </Link>
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 3: Atualizar `src/app/[locale]/page.tsx`**

```tsx
import { setRequestLocale } from 'next-intl/server';
import { Hero } from '@/components/sections/hero';
import { LatestWorks } from '@/components/sections/latest-works';
import { getFeaturedProjects, toSummary } from '@/lib/projects';

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const featured = getFeaturedProjects(locale).map(toSummary);

  return (
    <>
      <Hero />
      {featured.length > 0 && <LatestWorks projects={featured} />}
    </>
  );
}
```

- [ ] **Step 4: Conferir**

Run: `npm run lint && npm run typecheck && npm run dev`
Em `/pt`: seção "Últimos trabalhos" com título vertical no desktop, 1 card (projeto exemplo) mostrando o resumo, o nome em caixa alta e as tags; sem setas nem bullets (tudo cabe); hover cresce a imagem e a borda fica verde; "Ver mais" leva a `/pt/projetos` (404 por enquanto, normal). Para ver a navegação do carrossel: copiar a pasta `content/projects/projeto-exemplo` para `content/projects/projeto-2` e `projeto-3` (mudando `order`), conferir setas/bullets/arraste nos dois temas, **e apagar as cópias** antes do commit. Parar o servidor.

- [ ] **Step 5: Commit**

Conferir com `git status` que `content/projects/projeto-2` e `projeto-3` não existem mais.

```bash
git add src/components/project/project-card.tsx src/components/sections/latest-works.tsx "src/app/[locale]/page.tsx"
git commit -m "feat: add project card and latest works carousel" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 10: Faixa de stack e Sobre

**Files:**
- Create: `src/components/sections/stack-marquee.tsx`, `src/components/sections/about.tsx`
- Modify: `src/app/[locale]/page.tsx`

- [ ] **Step 1: Criar `src/components/sections/stack-marquee.tsx`**

Duas cópias da lista andando juntas; a segunda é decorativa (`aria-hidden`). Pausa no hover; para com movimento reduzido.

```tsx
import { useTranslations } from 'next-intl';
import { SectionLabel } from '@/components/ui/section-label';
import { FEATURED_STACK } from '@/lib/stack';

function MarqueeList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-[var(--marquee-gap)] motion-safe:animate-marquee group-hover:[animation-play-state:paused]"
    >
      {FEATURED_STACK.map(({ name, Icon }) => (
        <li key={name} className="flex items-center gap-3 text-fg-smooth">
          <Icon className="size-8" aria-hidden />
          <span className="font-label text-xl uppercase">{name}</span>
        </li>
      ))}
    </ul>
  );
}

export function StackMarquee() {
  const t = useTranslations('Stack');

  return (
    <section aria-labelledby="stack-title" className="py-16">
      <SectionLabel as="h2" className="mb-8 text-center">
        <span id="stack-title">{t('label')}</span>
      </SectionLabel>
      <div className="group flex overflow-hidden [--marquee-gap:3rem] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex gap-[var(--marquee-gap)]">
          <MarqueeList />
          <MarqueeList hidden />
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Criar `src/components/sections/about.tsx`**

```tsx
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { FaLinkedin } from 'react-icons/fa6';
import { Reveal } from '@/components/motion/reveal';
import { buttonClasses, buttonIconClasses } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { SectionLabel } from '@/components/ui/section-label';
import { siteConfig } from '@/lib/site-config';
import { STACK } from '@/lib/stack';

export function About() {
  const t = useTranslations('About');

  return (
    <section id="sobre" className="py-24">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative mx-auto w-full max-w-md">
            <Image
              src="/images/about.png"
              alt={t('photoAlt')}
              width={800}
              height={1000}
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="rounded-3xl border border-fg-faint object-cover"
            />
            <span className="absolute -left-4 top-10 rounded-full border-2 border-ink bg-primary px-4 py-2 font-label text-lg uppercase text-ink motion-safe:animate-float">
              {t('badgeCode')}
            </span>
            <span className="absolute -right-4 bottom-16 rounded-full border-2 border-ink bg-paper px-4 py-2 font-label text-lg uppercase text-ink [animation-delay:-0.5s] motion-safe:animate-float">
              {t('badgeProduct')}
            </span>
            {/* Ilustrações flutuantes provisórias (PENDENTE spec §13: trocar pelas ilustrações próprias). */}
            <span
              aria-hidden
              className="absolute -top-6 right-8 block size-14 rotate-12 rounded-2xl border-2 border-ink bg-secondary [animation-delay:-0.25s] motion-safe:animate-float"
            />
            <span
              aria-hidden
              className="absolute -bottom-5 left-10 block size-10 rounded-full border-2 border-ink bg-primary [animation-delay:-0.75s] motion-safe:animate-float"
            />
          </Reveal>

          <Reveal delay={0.05} className="flex flex-col gap-5">
            <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-tight">{t('title')}</h2>
            <p className="text-lg leading-relaxed text-fg-smooth">{t('p1')}</p>
            <p className="text-lg leading-relaxed text-fg-smooth">{t('p2')}</p>
            <p className="text-lg leading-relaxed text-fg-smooth">{t('p3')}</p>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <SectionLabel className="mb-8 text-center">{t('toolsLabel')}</SectionLabel>
          <ul className="mx-auto grid max-w-4xl grid-cols-4 gap-4 sm:grid-cols-6 lg:grid-cols-8">
            {STACK.map(({ name, Icon }) => (
              <li
                key={name}
                className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-fg-faint transition-colors duration-200 hover:border-primary"
              >
                <Icon className="size-7" aria-hidden />
                <span className="px-1 text-center text-[0.7rem] leading-tight text-fg-smooth">{name}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            <a href="#contato" className={buttonClasses()}>
              {t('contact')}
              <ArrowRight className={buttonIconClasses} aria-hidden />
            </a>
            <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className={buttonClasses()}>
              <FaLinkedin className="size-5" aria-hidden />
              {t('linkedin')}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
```

- [ ] **Step 3: Atualizar `src/app/[locale]/page.tsx`**

```tsx
import { setRequestLocale } from 'next-intl/server';
import { About } from '@/components/sections/about';
import { Hero } from '@/components/sections/hero';
import { LatestWorks } from '@/components/sections/latest-works';
import { StackMarquee } from '@/components/sections/stack-marquee';
import { getFeaturedProjects, toSummary } from '@/lib/projects';

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const featured = getFeaturedProjects(locale).map(toSummary);

  return (
    <>
      <Hero />
      {featured.length > 0 && <LatestWorks projects={featured} />}
      <StackMarquee />
      <About />
    </>
  );
}
```

- [ ] **Step 4: Conferir**

Run: `npm run lint && npm run typecheck && npm run dev`
Faixa rola contínua sem "pulo" no fim do loop e pausa no hover; selos do Sobre flutuam; grid com 16 tecnologias; com movimento reduzido nada se move. Parar o servidor.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/stack-marquee.tsx src/components/sections/about.tsx "src/app/[locale]/page.tsx"
git commit -m "feat: add stack marquee and about section" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 11: Serviços, contato e JSON-LD

**Files:**
- Create: `src/components/sections/services.tsx`, `src/components/sections/contact-cta.tsx`, `src/components/person-json-ld.tsx`
- Modify: `src/app/[locale]/page.tsx`

- [ ] **Step 1: Criar `src/components/sections/services.tsx`**

```tsx
import { Check, Globe, LayoutDashboard, Rocket, Workflow, type LucideIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { SectionLabel } from '@/components/ui/section-label';

type ServiceKey = 'landing' | 'sites' | 'systems' | 'automations';

const SERVICES: ReadonlyArray<{ key: ServiceKey; Icon: LucideIcon }> = [
  { key: 'landing', Icon: Rocket },
  { key: 'sites', Icon: Globe },
  { key: 'systems', Icon: LayoutDashboard },
  { key: 'automations', Icon: Workflow },
];

const ITEMS = ['item1', 'item2', 'item3'] as const;

export function Services() {
  const t = useTranslations('Services');

  return (
    <section id="servicos" className="py-24">
      <Container>
        <Reveal className="max-w-3xl">
          <SectionLabel>{t('label')}</SectionLabel>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-tight">{t('title')}</h2>
          <p className="mt-5 max-w-xl text-lg text-fg-smooth">{t('description')}</p>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ key, Icon }, index) => (
            <li key={key}>
              <Reveal delay={index * 0.05} className="h-full">
                <article className="group flex h-full flex-col gap-5 rounded-2xl border border-fg-faint p-6 transition-colors duration-200 hover:border-primary">
                  <span className="grid size-16 place-items-center rounded-full border border-fg-faint transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-ink">
                    <Icon className="size-7" aria-hidden />
                  </span>
                  <h3 className="font-display text-2xl font-bold">{t(`${key}.title`)}</h3>
                  <p className="text-fg-smooth">{t(`${key}.description`)}</p>
                  <ul className="mt-auto flex flex-col gap-2 text-sm">
                    {ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 size-4 shrink-0" aria-hidden />
                        {t(`${key}.${item}`)}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Criar `src/components/sections/contact-cta.tsx`**

Fundo verde nos dois temas, texto sempre escuro (`text-ink`) para manter contraste. O anel de foco também fica escuro nessa seção (`--focus`), senão seria verde sobre verde no tema escuro.

```tsx
import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/motion/reveal';
import { buttonClasses, buttonIconClasses } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Logo } from '@/components/ui/logo';
import { mailtoUrl } from '@/lib/site-config';
import { SOCIAL_LINKS } from '@/lib/social';

export function ContactCta() {
  const t = useTranslations('Contact');

  return (
    <section id="contato" className="bg-primary py-28 text-ink [--focus:#131315]">
      <Container>
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <Logo className="size-20 motion-safe:animate-rotate" />
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-tight">{t('title')}</h2>
          <p className="text-lg">{t('description')}</p>
          <a href={mailtoUrl} className={buttonClasses('inverse', 'mt-4')}>
            {t('cta')}
            <ArrowUpRight className={buttonIconClasses} aria-hidden />
          </a>
          <ul className="mt-4 flex items-center gap-6">
            {SOCIAL_LINKS.map(({ key, href, Icon }) => (
              <li key={key}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(key)}
                  className="grid size-11 place-items-center rounded-full transition-transform duration-120 ease-out hover:bg-ink/10 active:scale-95"
                >
                  <Icon className="size-6" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
```

- [ ] **Step 3: Criar `src/components/person-json-ld.tsx`**

O cargo vem das mensagens (`Metadata.jobTitle`), a mesma fonte dos textos da página. O `replace` impede que um `</script>` no conteúdo feche a tag.

```tsx
import { getTranslations } from 'next-intl/server';
import { localizedUrl } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export async function PersonJsonLd({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    url: localizedUrl(siteConfig.url, locale),
    jobTitle: t('jobTitle'),
    sameAs: Object.values(siteConfig.social),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
```

- [ ] **Step 4: Atualizar `src/app/[locale]/page.tsx`**

```tsx
import { setRequestLocale } from 'next-intl/server';
import { PersonJsonLd } from '@/components/person-json-ld';
import { About } from '@/components/sections/about';
import { ContactCta } from '@/components/sections/contact-cta';
import { Hero } from '@/components/sections/hero';
import { LatestWorks } from '@/components/sections/latest-works';
import { Services } from '@/components/sections/services';
import { StackMarquee } from '@/components/sections/stack-marquee';
import { getFeaturedProjects, toSummary } from '@/lib/projects';

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const featured = getFeaturedProjects(locale).map(toSummary);

  return (
    <>
      <Hero />
      {featured.length > 0 && <LatestWorks projects={featured} />}
      <StackMarquee />
      <About />
      <Services />
      <ContactCta />
      <PersonJsonLd locale={locale} />
    </>
  );
}
```

- [ ] **Step 5: Conferir**

Run: `npm run lint && npm run typecheck && npm run dev`
Home completa nos dois idiomas e nos dois temas; 4 cards de serviço (4 colunas a partir de 1024px, 2 no tablet, 1 no mobile); bloco verde com logo girando, botão abrindo o e-mail e 4 ícones sociais em nova aba; navegando com Tab no bloco verde, o anel de foco é escuro e visível; links do header rolam suave até cada seção sem ficar escondidos atrás do header. Parar o servidor.

- [ ] **Step 6: Commit**

```bash
git add src/components/sections/services.tsx src/components/sections/contact-cta.tsx src/components/person-json-ld.tsx "src/app/[locale]/page.tsx"
git commit -m "feat: add services, contact CTA and person structured data" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 12: SEO (sitemap, robots e metadados da home)

Os helpers `localizedUrl`, `buildAlternates` e `buildOpenGraph` já existem desde a Task 4.

**Files:**
- Create: `src/app/sitemap.ts`, `src/app/robots.ts`
- Modify: `src/app/[locale]/page.tsx`

- [ ] **Step 1: Criar `src/app/sitemap.ts`**

```ts
import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { getProjectSlugs } from '@/lib/projects';
import { buildAlternates, localizedUrl } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/projetos', ...getProjectSlugs().map((slug) => `/projetos/${slug}`)];

  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(siteConfig.url, locale, path),
      alternates: { languages: buildAlternates(siteConfig.url, locale, path).languages },
    })),
  );
}
```

- [ ] **Step 2: Criar `src/app/robots.ts`**

```ts
import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site-config';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
```

- [ ] **Step 3: Substituir `src/app/[locale]/page.tsx` (com metadados)**

O `openGraph` da home vem do layout (mesma URL); aqui só canonical e hreflang.

```tsx
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { PersonJsonLd } from '@/components/person-json-ld';
import { About } from '@/components/sections/about';
import { ContactCta } from '@/components/sections/contact-cta';
import { Hero } from '@/components/sections/hero';
import { LatestWorks } from '@/components/sections/latest-works';
import { Services } from '@/components/sections/services';
import { StackMarquee } from '@/components/sections/stack-marquee';
import { getFeaturedProjects, toSummary } from '@/lib/projects';
import { buildAlternates } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: buildAlternates(siteConfig.url, locale) };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const featured = getFeaturedProjects(locale).map(toSummary);

  return (
    <>
      <Hero />
      {featured.length > 0 && <LatestWorks projects={featured} />}
      <StackMarquee />
      <About />
      <Services />
      <ContactCta />
      <PersonJsonLd locale={locale} />
    </>
  );
}
```

- [ ] **Step 4: Conferir**

Run: `npm test && npm run build && npm run start`
- `http://localhost:3000/sitemap.xml`: 6 URLs (home, /projetos e o projeto exemplo, em pt e en) com `xhtml:link` alternates.
- `http://localhost:3000/robots.txt`: aponta para o sitemap.
- Código-fonte de `/pt`: `<link rel="canonical" href=".../pt">`; `hreflang` pt-BR, en e x-default; `og:title`, `og:description`, `og:url` (`.../pt`), `og:locale` (`pt_BR`), `og:image`; e o `<script type="application/ld+json">` com `jobTitle` "Desenvolvedor Fullstack".
- Resposta de `/pt` sem header HTTP `Link` com hreflang (DevTools → Network → Headers).
Parar o servidor.

- [ ] **Step 5: Commit**

```bash
git add src/app/sitemap.ts src/app/robots.ts "src/app/[locale]/page.tsx"
git commit -m "feat: add sitemap, robots and home alternates" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 13: Página /projetos

**Files:**
- Create: `src/app/[locale]/projetos/page.tsx`

- [ ] **Step 1: Criar `src/app/[locale]/projetos/page.tsx`**

O `openGraph` da página substitui o do layout por inteiro, por isso é montado completo com `buildOpenGraph`.

```tsx
import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Reveal } from '@/components/motion/reveal';
import { ProjectCard } from '@/components/project/project-card';
import { Container } from '@/components/ui/container';
import { routing } from '@/i18n/routing';
import { getProjects, toSummary } from '@/lib/projects';
import { buildAlternates, buildOpenGraph } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

type Props = { params: Promise<{ locale: string }> };

const CARD_SIZES = '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw';
const PATH = '/projetos';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'Projects' });
  return {
    title: t('title'),
    description: t('description'),
    alternates: buildAlternates(siteConfig.url, locale, PATH),
    openGraph: buildOpenGraph({
      base: siteConfig.url,
      siteName: siteConfig.name,
      locale,
      path: PATH,
      title: `${t('title')} · ${siteConfig.name}`,
      description: t('description'),
    }),
  };
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Projects');
  const projects = getProjects(locale).map(toSummary);

  return (
    <Container className="pb-24 pt-40">
      <h1 className="font-display text-[clamp(3rem,8vw,6rem)] font-bold leading-none">{t('title')}</h1>
      <p className="mt-6 max-w-xl text-lg text-fg-smooth">{t('description')}</p>
      <ul className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <li key={project.slug}>
            <Reveal delay={(index % 3) * 0.05} className="h-full">
              <ProjectCard project={project} sizes={CARD_SIZES} headingLevel="h2" preload={index === 0} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Container>
  );
}
```

- [ ] **Step 2: Conferir**

Run: `npm run lint && npm run typecheck && npm run dev`
`/pt/projetos` e `/en/projetos` mostram o título e o grid; o card usa `h2`; os links do header levam de volta à home na seção certa (URL `/pt#secao`, sem barra antes do `#`). Parar o servidor.

- [ ] **Step 3: Commit**

```bash
git add "src/app/[locale]/projetos/page.tsx"
git commit -m "feat: add projects index page" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 14: Detalhe do projeto (página inteira e modal)

**Files:**
- Create: `src/components/project/project-detail.tsx`, `src/components/project/project-modal.tsx`, `src/app/[locale]/projetos/[slug]/page.tsx`, `src/app/[locale]/@modal/default.tsx`, `src/app/[locale]/@modal/page.tsx`, `src/app/[locale]/@modal/[...rest]/page.tsx`, `src/app/[locale]/@modal/(.)projetos/[slug]/page.tsx`
- Modify: `src/app/[locale]/layout.tsx`

- [ ] **Step 1: Criar `src/components/project/project-detail.tsx`**

Único lugar que renderiza um projeto. Coluna de texto fixa à esquerda no desktop (abaixo do header, `--header-offset`); galeria rolando à direita. A capa tem `alt=""` porque repetiria o título ao lado; imagens da galeria usam a legenda.

```tsx
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { MDXContent } from '@/components/mdx-content';
import { buttonClasses, buttonIconClasses } from '@/components/ui/button';
import { Tag } from '@/components/ui/tag';
import type { Project } from '@/lib/projects';

type Props = { project: Project; titleId: string };

export function ProjectDetail({ project, titleId }: Props) {
  const t = useTranslations('Projects');
  const images = [{ src: project.cover, caption: undefined as string | undefined }, ...project.gallery];

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="flex flex-col gap-6 self-start lg:sticky lg:top-[var(--header-offset)]">
        <h1 id={titleId} className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-tight">
          {project.title}
        </h1>
        <dl className="flex gap-8 font-label text-sm uppercase tracking-wide text-fg-smooth">
          <div>
            <dt>{t('client')}</dt>
            <dd className="text-fg">{project.client}</dd>
          </div>
          <div>
            <dt>{t('year')}</dt>
            <dd className="text-fg">{project.year}</dd>
          </div>
        </dl>
        <ul className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
        <MDXContent code={project.body} />
        {(project.liveUrl || project.repoUrl) && (
          <div className="flex flex-wrap gap-4">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses()}>
                {t('live')}
                <ArrowUpRight className={buttonIconClasses} aria-hidden />
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses()}>
                {t('repo')}
                <ArrowUpRight className={buttonIconClasses} aria-hidden />
              </a>
            )}
          </div>
        )}
      </div>

      <ul className="flex flex-col gap-10">
        {images.map((image, index) => (
          <li key={image.src.src}>
            <figure className="flex flex-col gap-3">
              <Image
                src={image.src}
                alt={image.caption ?? ''}
                sizes="(min-width: 1024px) 58vw, 100vw"
                preload={index === 0}
                placeholder="blur"
                className="w-full rounded-2xl border border-fg-faint"
              />
              {image.caption && (
                <figcaption className="text-center font-label text-sm uppercase tracking-wide text-fg-smooth">
                  {image.caption}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

- [ ] **Step 2: Criar `src/components/project/project-modal.tsx`**

`<dialog>` nativo com `showModal()`: prende o foco, deixa o resto da página inerte e trata Esc. A animação é CSS (Task 4: `@starting-style` na entrada, `data-closing` na saída); a saída roda 250ms antes do `router.back()`. Quem abriu o modal é guardado num ref só se estiver fora do dialog (no StrictMode do dev o efeito roda duas vezes e, na segunda, o foco já está dentro dele). Ao desmontar, devolve o foco e religa o Lenis.

```tsx
'use client';

import { X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { getLenis } from '@/components/motion/lenis-store';

const CLOSE_MS = 250;

type Props = { children: ReactNode; closeLabel: string; labelledBy: string };

export function ProjectModal({ children, closeLabel, labelledBy }: Props) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const closingRef = useRef(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const active = document.activeElement;
    if (active instanceof HTMLElement && !dialog.contains(active)) openerRef.current = active;
    if (!dialog.open) dialog.showModal();
    getLenis()?.stop();

    return () => {
      getLenis()?.start();
      openerRef.current?.focus({ preventScroll: true });
    };
  }, []);

  const requestClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => router.back(), reduced ? 0 : CLOSE_MS);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      data-closing={closing || undefined}
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClose={() => {
        // Fechamento forçado pelo navegador (ex.: Esc repetido): mantém a URL coerente.
        if (!closingRef.current) {
          closingRef.current = true;
          router.back();
        }
      }}
      className="project-modal"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 pb-20 pt-6 md:px-10">
        <div className="sticky top-4 z-10 mb-6 flex justify-end">
          <button
            type="button"
            onClick={requestClose}
            className="flex items-center gap-2 rounded-full border border-fg-faint bg-bg px-4 py-2 font-label text-sm uppercase transition-transform duration-120 ease-out hover:border-primary active:scale-95"
          >
            <X className="size-4" aria-hidden />
            {closeLabel}
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
```

- [ ] **Step 3: Criar `src/app/[locale]/projetos/[slug]/page.tsx`**

Acesso direto, refresh ou link compartilhado. Sem `dynamicParams = false`: um slug desconhecido chega aqui e o `notFound()` mostra a 404 traduzida (com `dynamicParams = false` o Next devolveria a 404 raiz, sem idioma).

```tsx
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ProjectDetail } from '@/components/project/project-detail';
import { Container } from '@/components/ui/container';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { getProject, getProjectSlugs } from '@/lib/projects';
import { buildAlternates, buildOpenGraph } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const project = getProject(locale, slug);
  if (!project) return {};
  const path = `/projetos/${slug}`;
  return {
    title: project.title,
    description: project.summary,
    alternates: buildAlternates(siteConfig.url, locale, path),
    openGraph: buildOpenGraph({
      base: siteConfig.url,
      siteName: siteConfig.name,
      locale,
      path,
      title: `${project.title} · ${siteConfig.name}`,
      description: project.summary,
      image: project.cover.src,
    }),
  };
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProject(locale, slug);
  if (!project) notFound();
  const t = await getTranslations('Projects');

  return (
    <Container className="pb-24 pt-36">
      <Link
        href="/projetos"
        className="mb-10 inline-flex items-center gap-2 font-label text-sm uppercase tracking-wide text-fg-smooth hover:text-fg"
      >
        <ArrowLeft className="size-4" aria-hidden />
        {t('back')}
      </Link>
      <ProjectDetail project={project} titleId={`project-${slug}-title`} />
    </Container>
  );
}
```

- [ ] **Step 4: Criar `src/app/[locale]/@modal/default.tsx`**

```tsx
export default function ModalDefault() {
  return null;
}
```

- [ ] **Step 5: Criar `src/app/[locale]/@modal/page.tsx`**

Fecha o slot quando a navegação vai para a raiz do idioma (`/pt`), que o catch-all abaixo não cobre.

```tsx
export default function ModalRoot() {
  return null;
}
```

- [ ] **Step 6: Criar `src/app/[locale]/@modal/[...rest]/page.tsx`**

Fecha o slot em navegações feitas a partir do modal para outra rota (ex.: um link dentro do MDX ou navegação programática). O nome `[...rest]` precisa ser igual ao do catch-all de `[locale]/[...rest]` (Task 15): o Next recusa nomes diferentes para o mesmo segmento.

```tsx
export default function ModalCatchAll() {
  return null;
}
```

- [ ] **Step 7: Criar `src/app/[locale]/@modal/(.)projetos/[slug]/page.tsx`**

```tsx
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ProjectDetail } from '@/components/project/project-detail';
import { ProjectModal } from '@/components/project/project-modal';
import { getProject, getProjectSlugs } from '@/lib/projects';

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export default async function ProjectModalPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProject(locale, slug);
  if (!project) notFound();
  const t = await getTranslations('Projects');
  const titleId = `project-${slug}-modal-title`;

  return (
    <ProjectModal closeLabel={t('close')} labelledBy={titleId}>
      <ProjectDetail project={project} titleId={titleId} />
    </ProjectModal>
  );
}
```

- [ ] **Step 8: Substituir `src/app/[locale]/layout.tsx` (com o slot `@modal`)**

Única mudança em relação à Task 7: a prop `modal` e o `{modal}` depois do `<MobileNav />`.

```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { MobileNav } from '@/components/layout/mobile-nav';
import { Providers } from '@/components/providers';
import { LOCALE_META, routing } from '@/i18n/routing';
import { buildOpenGraph } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';
import { anybody, mohave, outfit } from '../fonts';
import '../globals.css';

type Props = { children: ReactNode; modal: ReactNode; params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t('title'), template: `%s · ${siteConfig.name}` },
    description: t('description'),
    openGraph: buildOpenGraph({
      base: siteConfig.url,
      siteName: siteConfig.name,
      locale,
      title: t('title'),
      description: t('description'),
    }),
  };
}

export default async function LocaleLayout({ children, modal, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations('Nav');

  return (
    <html
      lang={LOCALE_META[locale].htmlLang}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${anybody.variable} ${mohave.variable} ${outfit.variable}`}
    >
      <body>
        <noscript>
          <style>{'[data-reveal],[data-reveal] [style]{opacity:1!important;transform:none!important;filter:none!important}'}</style>
        </noscript>
        <NextIntlClientProvider>
          <Providers>
            <a href="#conteudo" className="skip-link">
              {t('skip')}
            </a>
            <Header />
            <main id="conteudo">{children}</main>
            <Footer />
            <MobileNav />
            {modal}
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 9: Conferir os fluxos**

Run: `npm run lint && npm run typecheck && npm run build && npm run start`
- Em `/pt`, clicar no card: abre o modal (sobe e aparece em 400ms, fundo escurece), URL vira `/pt/projetos/projeto-exemplo`, a home não rola por trás.
- Esc ou "Fechar": modal e fundo somem em 250ms, URL volta a `/pt`, o foco volta ao card (Tab seguinte continua dali).
- Voltar do navegador com o modal aberto: fecha.
- Abrir `/pt/projetos/projeto-exemplo` direto (nova aba): página inteira com "Voltar aos projetos", sem modal. Nessa página, trocar o idioma leva a `/en/projetos/projeto-exemplo`.
- Com o modal aberto, recarregar (F5): mostra a página inteira.
- Em `/pt/projetos`, clicar no card: também abre como modal.
- Código-fonte de `/pt/projetos/projeto-exemplo`: `og:title`, `og:url`, `og:locale` e `og:image` (capa) preenchidos, junto com `og:site_name`.
Parar o servidor.

- [ ] **Step 10: Commit**

```bash
git add src/components/project "src/app/[locale]/projetos/[slug]" "src/app/[locale]/@modal" "src/app/[locale]/layout.tsx"
git commit -m "feat: add project detail as full page and intercepted modal" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 15: Páginas 404

**Files:**
- Create: `src/app/[locale]/not-found.tsx`, `src/app/[locale]/[...rest]/page.tsx`

- [ ] **Step 1: Criar `src/app/[locale]/not-found.tsx`**

Segue a referência: sem header, footer nem menu inferior (escondidos pela regra `body:has([data-page="not-found"])` da Task 4), título em degradê tremendo sem parar, subtítulo, texto e botão para a home. Com movimento reduzido o tremor não roda (`motion-safe:`).

```tsx
import { ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { buttonClasses } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <Container className="flex min-h-svh flex-col items-center justify-center gap-6 text-center">
      <div data-page="not-found" className="flex flex-col items-center gap-6">
        <h1 className="bg-linear-45 from-fg from-40% to-fg-smooth bg-clip-text font-display text-[clamp(3.5rem,10vw,5rem)] font-bold leading-none text-transparent motion-safe:animate-shake">
          {t('title')}
        </h1>
        <h2 className="font-label text-2xl uppercase tracking-wide">{t('subtitle')}</h2>
        <p className="text-lg text-fg-smooth">{t('description')}</p>
        <Link href="/" className={buttonClasses('primary', 'mt-4')}>
          <ArrowLeft className="size-5" aria-hidden />
          {t('cta')}
        </Link>
      </div>
    </Container>
  );
}
```

- [ ] **Step 2: Criar `src/app/[locale]/[...rest]/page.tsx`**

Faz qualquer caminho desconhecido dentro de um idioma cair na 404 traduzida. Como na referência, essa resposta é gerada sob demanda (não existe lista finita de caminhos para pré-gerar).

```tsx
import { notFound } from 'next/navigation';

export default function CatchAllPage() {
  notFound();
}
```

- [ ] **Step 3: Conferir build e rotas**

Run: `npm run build`
Expected: na tabela de rotas do build, `/[locale]`, `/[locale]/projetos` e `/[locale]/projetos/[slug]` aparecem pré-geradas (● ou ○); só `/[locale]/[...rest]` (e o slot `@modal/[...rest]`) aparecem como dinâmicas (ƒ). Se `/[locale]/projetos` ou `/[locale]/projetos/[slug]` virarem ƒ, parar e relatar.

Run: `npm run start`
- `/pt/qualquer-coisa` e `/pt/projetos/nao-existe`: 404 em português, sem header, footer nem barra inferior, título tremendo (status 404 na aba Network).
- `/en/qualquer-coisa`: 404 em inglês.
- Botão "Voltar ao início" leva a `/pt` e o header volta a aparecer.
Parar o servidor.

- [ ] **Step 4: Commit**

```bash
git add "src/app/[locale]/not-found.tsx" "src/app/[locale]/[...rest]"
git commit -m "feat: add localized 404 pages" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 16: Testes de ponta a ponta (Playwright)

**Files:**
- Create: `playwright.config.ts`, `e2e/site.spec.ts`

- [ ] **Step 1: Instalar o Chromium do Playwright**

Run: `npx playwright install chromium`
Expected: download concluído.

- [ ] **Step 2: Criar `playwright.config.ts`**

Movimento reduzido nos testes: sem Lenis e sem atrasos de animação, comportamento determinístico.

```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: 'http://localhost:3000',
    locale: 'pt-BR',
    reducedMotion: 'reduce',
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'npm run build && npm run start',
    url: 'http://localhost:3000/pt',
    timeout: 240_000,
    reuseExistingServer: !process.env.CI,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

- [ ] **Step 3: Criar `e2e/site.spec.ts`**

```ts
import { expect, test, type Page } from '@playwright/test';

async function openProjectModal(page: Page) {
  await page.goto('/pt');
  const card = page.getByRole('link', { name: /Projeto exemplo/ }).first();
  await card.click();
  await expect(page).toHaveURL(/\/pt\/projetos\/projeto-exemplo$/);
  const dialog = page.getByRole('dialog', { name: 'Projeto exemplo' });
  await expect(dialog).toBeVisible();
  return { card, dialog };
}

test('root redirects to the default locale', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/pt$/);
});

test('home renders in Portuguese', async ({ page }) => {
  await page.goto('/pt');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Desenvolvedor Fullstack');
});

test('home renders in English', async ({ page }) => {
  await page.goto('/en');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Fullstack Developer');
});

test('switching language keeps the current page', async ({ page }) => {
  await page.goto('/pt/projetos');
  await page.getByRole('button', { name: /Idioma/ }).click();
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en\/projetos$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Projects');
});

test('switching language keeps the section hash', async ({ page }) => {
  await page.goto('/pt#servicos');
  await page.getByRole('button', { name: /Idioma/ }).click();
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en\/?#servicos$/);
});

test('project card opens a modal, Escape closes it and returns focus', async ({ page }) => {
  const { card, dialog } = await openProjectModal(page);
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/\/pt$/);
  await expect(dialog).toBeHidden();
  await expect(card).toBeFocused();
});

test('the close button closes the modal', async ({ page }) => {
  const { dialog } = await openProjectModal(page);
  await dialog.getByRole('button', { name: 'Fechar' }).click();
  await expect(page).toHaveURL(/\/pt$/);
  await expect(dialog).toBeHidden();
});

test('browser back closes the modal', async ({ page }) => {
  const { dialog } = await openProjectModal(page);
  await page.goBack();
  await expect(page).toHaveURL(/\/pt$/);
  await expect(dialog).toBeHidden();
});

test('direct access to a project renders the full page', async ({ page }) => {
  await page.goto('/pt/projetos/projeto-exemplo');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 1, name: 'Projeto exemplo' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Voltar aos projetos' })).toBeVisible();
});

test('theme toggles and persists after reload', async ({ page }) => {
  await page.goto('/pt');
  const html = page.locator('html');
  await expect(html).toHaveClass(/dark/);

  await page.getByRole('button', { name: 'Alternar tema claro e escuro' }).click();
  await expect(html).toHaveClass(/light/);

  await page.reload();
  await expect(html).toHaveClass(/light/);
});

test('unknown project returns a localized 404', async ({ page }) => {
  const response = await page.goto('/pt/projetos/nao-existe');
  expect(response?.status()).toBe(404);
  await expect(page.getByText('Essa página não existe ou mudou de endereço.')).toBeVisible();
});

test('unknown path returns a localized 404 without the site header', async ({ page }) => {
  const response = await page.goto('/en/qualquer-coisa');
  expect(response?.status()).toBe(404);
  await expect(page.getByText("This page doesn't exist or has moved.")).toBeVisible();
  await expect(page.locator('.site-header')).toBeHidden();
});
```

- [ ] **Step 4: Rodar**

Run: `npm run test:e2e`
Expected: 12 passed. Se algum falhar, abrir o relatório (`npx playwright show-report`), corrigir a causa no código (não afrouxar o teste) e rodar de novo.

- [ ] **Step 5: Commit**

```bash
git add playwright.config.ts e2e
git commit -m "test: add end-to-end coverage for routing, modal, theme and 404" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 17: Verificação final

**Files:** nenhum novo (só correções que aparecerem)

- [ ] **Step 1: Bateria completa**

Run: `npm run lint && npm run typecheck && npm test && npm run test:e2e`
Expected: tudo verde.

- [ ] **Step 2: Lighthouse**

Run: `npm run build && npm run start`. No Chrome, DevTools → Lighthouse → Desktop e depois Mobile → Performance, Accessibility, Best Practices, SEO em `http://localhost:3000/pt`.
Expected: ≥ 95 em Performance, Accessibility e SEO. Abaixo disso: anotar o item apontado e corrigir (normalmente `sizes` de imagem, contraste ou rótulo faltando). Repetir no tema claro (contraste).

- [ ] **Step 3: Checagem manual do spec §5 (movimento)**

Com o servidor rodando, conferir cada linha da tabela de movimento do spec: Lenis (rolagem suave, âncoras param logo abaixo do header), header (rolar para baixo some; rolar um pouco para cima volta; repetir várias vezes, inclusive com rolagens curtas; vira pílula fora do topo), hero em sequência, reveal das seções, botão-tecla, seta "calling", hover dos cards, carrossel (se houver mais de um card), dropdown de idioma, troca de tema, modal abre/fecha, fade de página (troca de página sem rolagem animada até o topo), faixa, flutuação dos selos e ilustrações, logo girando, shake da 404. Depois ligar "prefers-reduced-motion: reduce" no DevTools e confirmar que nada se move (escala, deslocamento e giro instantâneos ou ausentes), só fades.

- [ ] **Step 4: Responsivo e sem JavaScript**

- DevTools em 375px, 768px e 1280px na home, em `/pt/projetos` e no modal: nada estoura a largura, barra inferior aparece só no mobile, o footer não fica escondido atrás dela.
- DevTools → desativar JavaScript e recarregar `/pt`: o site abre no tema escuro, hero e seções visíveis, links de seção funcionam, cards abrem a página do projeto. Reativar o JavaScript.

- [ ] **Step 5: Commit das correções (se houver)**

Revisar `git status` antes: só entram arquivos de `src/`, `content/`, `e2e/`, `messages/` e configs do projeto. Adicionar pelos caminhos alterados (nunca `git add -A`).

```bash
git status
git add <caminhos alterados>
git commit -m "fix: address final verification findings" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

- [ ] **Step 6: Entregar**

Relatar ao usuário o que passou e pedir que ele rode `git push` no terminal dele. Listar o conteúdo ainda provisório (spec §13), arquivo por arquivo:
- `src/lib/site-config.ts`: `email`, `whatsapp`, `social.linkedin`, `social.instagram` (enquanto forem placeholders, entram no JSON-LD `sameAs` e nos links do site).
- `messages/pt.json` e `messages/en.json`: `Hero`, `About` (p1–p3), `Services`, `Contact`.
- `src/lib/stack.ts`: tecnologias reais.
- `src/components/ui/logo.tsx`: logo própria.
- `public/images/avatar.png`, `public/images/about.png`, `public/og.png`: fotos reais (o script de placeholders não sobrescreve arquivos existentes).
- Ilustrações flutuantes do Sobre (`src/components/sections/about.tsx`).
- `content/projects/`: projetos reais no lugar de `projeto-exemplo`.

Deploy na Vercel: importar o repositório em vercel.com, sem variáveis obrigatórias. A URL canônica usa o domínio de produção do projeto na Vercel; ao ligar o domínio próprio (ex.: `thiagomorais.com`) ao projeto, ela passa a usar esse domínio no deploy seguinte. `NEXT_PUBLIC_SITE_URL` só é necessária para forçar outro endereço.
