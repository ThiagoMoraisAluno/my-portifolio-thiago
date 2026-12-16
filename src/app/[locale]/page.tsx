import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { PersonJsonLd } from '@/components/person-json-ld';
import { About } from '@/components/sections/about';
import { ContactCta } from '@/components/sections/contact-cta';
import { Hero } from '@/components/sections/hero';
import { LatestWorks } from '@/components/sections/latest-works';
import { Services } from '@/components/sections/services';
import { StackMarquee } from '@/components/sections/stack-marquee';
import { getFeaturedProjects, toSummary } from '@/lib/projects';
import { buildAlternates } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: buildAlternates(siteConfig.url, locale) };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const featured = getFeaturedProjects(locale).map(toSummary);

  return (
    <>
      <Hero />
      {featured.length > 0 && <LatestWorks projects={featured} />}
      <StackMarquee />
      <About />
      <Services />
      <ContactCta />
      <PersonJsonLd locale={locale} />
    </>
  );
}
