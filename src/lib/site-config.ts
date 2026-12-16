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
