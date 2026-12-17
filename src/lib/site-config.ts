const PRODUCTION_URL = 'https://thicodestudio.com.br';

// Ordem: variável explícita; domínio próprio no deploy de produção da Vercel; nos previews, a URL
// de produção do projeto na Vercel; localhost no desenvolvimento.
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, '');
  if (process.env.VERCEL_ENV === 'production') return PRODUCTION_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return 'http://localhost:3000';
}

export const siteConfig = {
  name: 'Thiago Morais',
  url: resolveSiteUrl(),
  // PENDENTE (spec §13): e-mail de contato.
  email: 'contato@exemplo.com',
  // DDI + DDD + número, só dígitos.
  whatsapp: '5584992208894',
  // Perfil ainda inexistente fica null: some dos ícones de contato e do JSON-LD.
  social: {
    linkedin: 'https://www.linkedin.com/in/thiago-morais-cordeiro-978484218/',
    github: 'https://github.com/ThiagoMoraisAluno',
    instagram: null,
  } satisfies Record<string, string | null>,
} as const;

export const mailtoUrl = `mailto:${siteConfig.email}`;
export const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}`;
