import Image from 'next/image';
import { useTranslations } from 'next-intl';
import type { CSSProperties } from 'react';

/** Posição de cada camada em % da composição quadrada (medida sobre a arte original de 1024px). */
const box = (left: number, top: number, width: number): CSSProperties => ({
  left: `${left}%`,
  top: `${top}%`,
  width: `${width}%`,
});

/**
 * Ilustração do Sobre em camadas: card verde, foto e os dois personagens.
 * Os personagens ficam separados para animar como na referência
 * (o de "lógica" balança, o de "criatividade" flutua).
 */
export function AboutIllustration() {
  const t = useTranslations('About');

  return (
    <figure className="relative aspect-square w-full">
      <div className="absolute rounded-[5.7%] bg-primary" style={{ ...box(14.94, 16.6, 70.12), aspectRatio: '1' }} />

      <Image
        src="/images/about-photo.webp"
        alt={t('photoAlt')}
        width={711}
        height={610}
        sizes="(min-width: 1024px) 20rem, 70vw"
        className="absolute h-auto"
        style={box(14.94, 27.05, 69.43)}
      />

      <div className="about-logic absolute" style={box(8.17, 46.68, 22.45)}>
        <Image src="/images/about-logic.webp" alt="" width={418} height={722} sizes="(min-width: 1024px) 7rem, 23vw" className="h-auto w-full" />
      </div>

      <div className="about-creativity absolute" style={box(58.4, 16.99, 35.21)}>
        <Image src="/images/about-creativity.webp" alt="" width={721} height={798} sizes="(min-width: 1024px) 10rem, 36vw" className="h-auto w-full" />
      </div>

      <figcaption className="contents font-label text-base uppercase text-fg">
        <span className="absolute -translate-x-1/2" style={{ left: '19.5%', top: '88%' }}>
          {t('logic')}
        </span>
        <span className="absolute -translate-x-1/2" style={{ left: '78%', top: '11.5%' }}>
          {t('creativity')}
        </span>
      </figcaption>
    </figure>
  );
}
