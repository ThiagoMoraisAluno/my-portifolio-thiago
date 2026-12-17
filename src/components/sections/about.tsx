import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { FaLinkedin } from 'react-icons/fa6';
import { AnchorLink } from '@/components/motion/anchor-link';
import { Reveal } from '@/components/motion/reveal';
import { buttonClasses, buttonIconClasses } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { SectionLabel } from '@/components/ui/section-label';
import { siteConfig } from '@/lib/site-config';
import { STACK } from '@/lib/stack';
import { AboutIllustration } from './about-illustration';

const PARAGRAPHS = ['p1', 'p2', 'p3', 'p4'] as const;

export function About() {
  const t = useTranslations('About');

  return (
    <section id="sobre" className="py-24">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative mx-auto w-full max-w-md">
            <AboutIllustration />
          </Reveal>

          <Reveal delay={0.05} className="flex flex-col gap-5">
            <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-tight">{t('title')}</h2>
            {PARAGRAPHS.map((key) => (
              <p key={key} className="text-lg leading-relaxed text-fg-smooth">
                {t.rich(key, { strong: (chunks) => <strong className="font-semibold text-fg">{chunks}</strong> })}
              </p>
            ))}
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <SectionLabel className="mb-8 text-center">{t('toolsLabel')}</SectionLabel>
          {/* Flex em vez de grid: a última linha incompleta fica centralizada. Larguras = 4/6/8 colunas. */}
          <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-4">
            {STACK.map(({ name, Icon }) => (
              <li
                key={name}
                className="flex aspect-square w-[calc((100%-3rem)/4)] sm:w-[calc((100%-5rem)/6)] lg:w-[calc((100%-7rem)/8)] flex-col items-center justify-center gap-1 rounded-2xl sm:gap-2 border border-fg-faint transition-colors duration-200 hover:border-primary"
              >
                <Icon className="size-7" aria-hidden />
                <span className="px-1 text-center text-[0.7rem] leading-none text-fg-smooth sm:leading-tight">{name}</span>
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
