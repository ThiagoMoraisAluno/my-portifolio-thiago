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
