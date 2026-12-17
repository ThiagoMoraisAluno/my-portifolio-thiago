import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { localizedUrl } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export async function PersonJsonLd({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    url: localizedUrl(siteConfig.url, locale),
    jobTitle: t('jobTitle'),
    sameAs: Object.values(siteConfig.social).filter((url) => url !== null),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
