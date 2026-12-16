import { Check, Globe, LayoutDashboard, Rocket, Workflow, type LucideIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { SectionLabel } from '@/components/ui/section-label';

type ServiceKey = 'landing' | 'sites' | 'systems' | 'automations';

const SERVICES: ReadonlyArray<{ key: ServiceKey; Icon: LucideIcon }> = [
  { key: 'landing', Icon: Rocket },
  { key: 'sites', Icon: Globe },
  { key: 'systems', Icon: LayoutDashboard },
  { key: 'automations', Icon: Workflow },
];

const ITEMS = ['item1', 'item2', 'item3'] as const;

export function Services() {
  const t = useTranslations('Services');

  return (
    <section id="servicos" className="py-24">
      <Container>
        <Reveal className="max-w-3xl">
          <SectionLabel>{t('label')}</SectionLabel>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-tight">{t('title')}</h2>
          <p className="mt-5 max-w-xl text-lg text-fg-smooth">{t('description')}</p>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ key, Icon }, index) => (
            <li key={key}>
              <Reveal delay={index * 0.05} className="h-full">
                <article className="group flex h-full flex-col gap-5 rounded-2xl border border-fg-faint p-6 transition-colors duration-200 hover:border-primary">
                  <span className="grid size-16 place-items-center rounded-full border border-fg-faint transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-ink">
                    <Icon className="size-7" aria-hidden />
                  </span>
                  <h3 className="font-display text-2xl font-bold">{t(`${key}.title`)}</h3>
                  <p className="text-fg-smooth">{t(`${key}.description`)}</p>
                  <ul className="mt-auto flex flex-col gap-2 text-sm">
                    {ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 size-4 shrink-0" aria-hidden />
                        {t(`${key}.${item}`)}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
