import { setRequestLocale } from 'next-intl/server';
import { Hero } from '@/components/sections/hero';
import { LatestWorks } from '@/components/sections/latest-works';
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
    </>
  );
}
