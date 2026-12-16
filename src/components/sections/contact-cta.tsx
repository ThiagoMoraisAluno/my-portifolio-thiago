import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/motion/reveal';
import { buttonClasses } from '@/components/ui/button';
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
          <Logo variant="mono" className="size-20 motion-safe:animate-rotate" />
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-tight">{t('title')}</h2>
          <p className="mb-4 text-xl">{t('description')}</p>
          <a href={mailtoUrl} className={buttonClasses('cta')}>
            {t('cta')}
            <ArrowUpRight className="size-7" aria-hidden />
          </a>
          <ul className="mt-2 flex flex-wrap items-center justify-center gap-5">
            {SOCIAL_LINKS.map(({ key, href, Icon }) => (
              <li key={key}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(key)}
                  className="flex transition-transform duration-400 ease-[ease] hover:scale-120"
                >
                  <Icon className="size-7" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
