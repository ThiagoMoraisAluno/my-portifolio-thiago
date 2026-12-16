import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { FaLinkedin } from 'react-icons/fa6';
import { AnchorLink } from '@/components/motion/anchor-link';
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
              width={1024}
              height={1024}
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="h-auto w-full"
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
            <AnchorLink anchor="contato" className={buttonClasses()}>
              {t('contact')}
              <ArrowRight className={buttonIconClasses} aria-hidden />
            </AnchorLink>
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
