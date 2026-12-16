import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import { AnchorLink } from '@/components/motion/anchor-link';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { MobileNav } from '@/components/layout/mobile-nav';
import { Providers } from '@/components/providers';
import { LOCALE_META, routing } from '@/i18n/routing';
import { buildOpenGraph } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';
import { anybody, mohave, outfit } from '../fonts';
import '../globals.css';

type Props = { children: ReactNode; modal: ReactNode; params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t('title'), template: `%s · ${siteConfig.name}` },
    description: t('description'),
    openGraph: buildOpenGraph({
      base: siteConfig.url,
      siteName: siteConfig.name,
      locale,
      title: t('title'),
      description: t('description'),
    }),
  };
}

export default async function LocaleLayout({ children, modal, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations('Nav');

  return (
    <html
      lang={LOCALE_META[locale].htmlLang}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${anybody.variable} ${mohave.variable} ${outfit.variable}`}
    >
      <body>
        <noscript>
          <style>{'[data-reveal],[data-reveal] [style]{opacity:1!important;transform:none!important;filter:none!important}'}</style>
        </noscript>
        <NextIntlClientProvider>
          <Providers>
            <AnchorLink anchor="conteudo" focusTarget className="skip-link">
              {t('skip')}
            </AnchorLink>
            <Header />
            <main id="conteudo" tabIndex={-1} className="outline-none">{children}</main>
            <Footer />
            <MobileNav />
            {modal}
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
