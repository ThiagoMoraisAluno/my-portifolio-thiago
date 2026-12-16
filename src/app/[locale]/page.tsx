import { setRequestLocale } from 'next-intl/server';
import { PersonJsonLd } from '@/components/person-json-ld';
import { About } from '@/components/sections/about';
import { ContactCta } from '@/components/sections/contact-cta';
import { Hero } from '@/components/sections/hero';
import { LatestWorks } from '@/components/sections/latest-works';
import { Services } from '@/components/sections/services';
import { StackMarquee } from '@/components/sections/stack-marquee';
import { getFeaturedProjects, toSummary } from '@/lib/projects';

type Props = { params: Promise<{ locale: string }> };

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
