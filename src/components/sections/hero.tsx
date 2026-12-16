import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import type { CSSProperties } from 'react';
import { AnchorLink } from '@/components/motion/anchor-link';
import { buttonClasses, buttonIconClasses } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

/** Posição do item na sequência de entrada do hero. */
const step = (i: number) => ({ '--i': i }) as CSSProperties;

export function Hero() {
  const t = useTranslations('Hero');

  return (
    <section id="inicio" className="flex min-h-svh items-center pb-20 pt-36">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
          <div className="hero-item flex flex-col gap-4" style={step(0)}>
            <AnchorLink anchor="sobre" aria-label={t('aboutLink')} className="hero-avatar">
              <Image
                src="/images/avatar.png"
                alt={t('avatarAlt')}
                width={72}
                height={72}
                loading="eager"
                className="size-full object-cover"
              />
            </AnchorLink>
            <p className="font-label text-2xl uppercase leading-tight">{t('greeting')}</p>
          </div>

          <div className="@container">
            {/* A partir de sm cada linha fica inteira: a fonte acompanha a largura da coluna (8.2cqi ≈ linha mais longa). */}
            <h1 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] font-bold leading-[1.02] tracking-tight sm:whitespace-nowrap sm:text-[min(5.5rem,8.2cqi)]">
              <span className="hero-item hero-gradient-text block w-fit" style={step(1)}>
                {t('titleLine1')}
              </span>
              <span className="hero-item hero-gradient-text block w-fit" style={step(2)}>
                {t('titleLine2')}
              </span>
            </h1>
            <div className="hero-item mt-10" style={step(3)}>
              <AnchorLink anchor="servicos" className={buttonClasses()}>
                {t('cta')}
                <ArrowRight className={buttonIconClasses} aria-hidden />
              </AnchorLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
