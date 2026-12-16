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
