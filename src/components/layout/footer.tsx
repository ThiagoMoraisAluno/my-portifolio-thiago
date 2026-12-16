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
