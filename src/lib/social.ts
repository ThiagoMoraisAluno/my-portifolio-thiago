import type { IconType } from 'react-icons';
// Boxicons (bxl), a mesma família de ícones da referência.
import { BiLogoGithub, BiLogoInstagramAlt, BiLogoLinkedin, BiLogoWhatsapp } from 'react-icons/bi';
import { siteConfig, whatsappUrl } from './site-config';

export type SocialKey = 'linkedin' | 'github' | 'instagram' | 'whatsapp';

type SocialLink = { key: SocialKey; href: string; Icon: IconType };

const ALL_LINKS: ReadonlyArray<{ key: SocialKey; href: string | null; Icon: IconType }> = [
  { key: 'linkedin', href: siteConfig.social.linkedin, Icon: BiLogoLinkedin },
  { key: 'github', href: siteConfig.social.github, Icon: BiLogoGithub },
  { key: 'instagram', href: siteConfig.social.instagram, Icon: BiLogoInstagramAlt },
  { key: 'whatsapp', href: whatsappUrl, Icon: BiLogoWhatsapp },
];

// Perfis sem URL (ainda não criados) não viram ícone.
export const SOCIAL_LINKS: ReadonlyArray<SocialLink> = ALL_LINKS.filter(
  (link): link is SocialLink => link.href !== null,
);
