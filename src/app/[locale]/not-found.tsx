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
