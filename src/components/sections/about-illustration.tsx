import Image from 'next/image';
import { useTranslations } from 'next-intl';
import type { CSSProperties } from 'react';

/** Posição de cada camada em % da composição quadrada. */
const box = (left: number, top: number, width: number): CSSProperties => ({
  left: `${left}%`,
  top: `${top}%`,
  width: `${width}%`,
});

/**
 * Ilustração do Sobre em camadas: card verde, foto e os dois personagens.
 * Os personagens ficam separados para animar: o da "lógica" (sentado no notebook)
 * balança, o da "criatividade" (pulando com o pincel) flutua.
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

      <div className="about-logic absolute" style={box(0, 51, 38)}>
        <Image src="/images/about-coder.webp" alt="" width={752} height={780} sizes="(min-width: 1024px) 12rem, 38vw" className="h-auto w-full" />
      </div>

      <div className="about-creativity absolute" style={box(65, 9.5, 33)}>
        <Image src="/images/about-artist.webp" alt="" width={606} height={880} sizes="(min-width: 1024px) 11rem, 33vw" className="h-auto w-full" />
      </div>

      <figcaption className="contents font-label text-base uppercase text-fg">
        <span className="absolute -translate-x-1/2" style={{ left: '19%', top: '92%' }}>
          {t('logic')}
        </span>
        <span className="absolute -translate-x-1/2" style={{ left: '81.5%', top: '1.5%' }}>
          {t('creativity')}
        </span>
      </figcaption>
    </figure>
  );
}
