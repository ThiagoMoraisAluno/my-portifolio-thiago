import { useTranslations } from 'next-intl';
import { SectionLabel } from '@/components/ui/section-label';
import { FEATURED_STACK } from '@/lib/stack';

const MARQUEE_COPIES = 4;

function MarqueeList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-[var(--marquee-gap)] motion-safe:animate-marquee group-hover:[animation-play-state:paused]"
    >
      {FEATURED_STACK.map(({ name, Icon }) => (
        <li key={name} className="flex items-center gap-3 text-fg-smooth">
          <Icon className="size-8" aria-hidden />
          <span className="font-label text-xl uppercase">{name}</span>
        </li>
      ))}
    </ul>
  );
}

export function StackMarquee() {
  const t = useTranslations('Stack');

  return (
    <section aria-labelledby="stack-title" className="py-16">
      <SectionLabel as="h2" className="mb-8 text-center">
        <span id="stack-title">{t('label')}</span>
      </SectionLabel>
      <div className="group flex overflow-hidden [--marquee-gap:3rem] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex gap-[var(--marquee-gap)]">
          {/* Cada cópia anda a própria largura; com a lista curta, duas cópias deixavam vão no fim da
              volta em telas largas. Quatro cobrem até ~3x a largura de uma lista. */}
          {Array.from({ length: MARQUEE_COPIES }, (_, i) => (
            <MarqueeList key={i} hidden={i > 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
