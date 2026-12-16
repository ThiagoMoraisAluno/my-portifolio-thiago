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
          <Logo variant="mono" className="size-20 motion-safe:animate-rotate" />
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
