import { Globe, LayoutDashboard, Rocket, Workflow, type LucideIcon } from 'lucide-react';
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

/** Atraso de entrada de cada card (s): intervalos que encurtam, para não parecer uma fila mecânica. */
const STAGGER = [0, 0.06, 0.1, 0.13] as const;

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
              <Reveal delay={STAGGER[index]} className="h-full">
                <article className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl border border-fg-faint bg-[linear-gradient(0deg,var(--bg)_40%,var(--fg-faint))] p-6 transition-[translate,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-primary">
                  {/* Ícone grande e apagado no canto: no hover desliza para dentro do card. */}
                  <Icon
                    className="pointer-events-none absolute bottom-0 right-0 size-40 translate-x-[28%] translate-y-[48%] text-fg opacity-10 transition-transform duration-300 ease-out group-hover:translate-x-[12%] group-hover:translate-y-[12%]"
                    aria-hidden
                  />
                  <span className="relative grid size-16 place-items-center rounded-full border border-fg-faint transition-[background-color,border-color,color] duration-200 ease-[ease] group-hover:border-primary group-hover:bg-primary group-hover:text-ink">
                    <Icon className="size-7" aria-hidden />
                  </span>
                  <h3 className="relative font-display text-2xl font-bold">{t(`${key}.title`)}</h3>
                  <p className="relative text-fg-smooth">{t(`${key}.description`)}</p>
                  <ul className="relative mt-auto flex flex-wrap gap-2">
                    {ITEMS.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg bg-fg px-2 py-1 font-label text-xs font-semibold uppercase leading-tight text-bg"
                      >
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
