import { getTranslations, setRequestLocale } from 'next-intl/server';

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Hero');

  return (
    <section className="flex min-h-svh items-center justify-center">
      <h1 className="font-display text-6xl font-bold">{t('titleLine1')}</h1>
    </section>
  );
}
