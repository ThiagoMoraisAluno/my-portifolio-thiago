'use client';

import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useCallback, useSyncExternalStore } from 'react';
import { Reveal } from '@/components/motion/reveal';
import { ProjectCard } from '@/components/project/project-card';
import { buttonClasses, buttonIconClasses } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Link } from '@/i18n/navigation';
import type { ProjectSummary } from '@/lib/projects';

const SLIDE_SIZES = '(min-width: 1024px) 40vw, (min-width: 768px) 48vw, 85vw';
const arrowClasses =
  'grid size-12 place-items-center rounded-xl border-2 border-fg bg-bg shadow-[0_6px_0_0_var(--fg)] transition-[transform,box-shadow] duration-120 ease-out active:translate-y-1.5 active:shadow-none disabled:opacity-30';

export function LatestWorks({ projects }: { projects: ProjectSummary[] }) {
  const t = useTranslations('Works');
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps' });

  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!emblaApi) return () => {};
      emblaApi.on('select', onChange).on('reInit', onChange);
      return () => {
        emblaApi.off('select', onChange).off('reInit', onChange);
      };
    },
    [emblaApi],
  );

  const canPrev = useSyncExternalStore(subscribe, () => emblaApi?.canScrollPrev() ?? false, () => false);
  const canNext = useSyncExternalStore(subscribe, () => emblaApi?.canScrollNext() ?? false, () => false);
  const selected = useSyncExternalStore(subscribe, () => emblaApi?.selectedScrollSnap() ?? 0, () => 0);
  const snapCount = useSyncExternalStore(subscribe, () => emblaApi?.scrollSnapList().length ?? 0, () => 0);
  const hasNav = canPrev || canNext;

  return (
    <section id="projetos" className="relative py-24">
      <Container className="relative lg:pl-24">
        <h2 className="mb-10 text-center font-display text-4xl font-bold uppercase lg:absolute lg:left-10 lg:top-0 lg:mb-0 lg:rotate-180 lg:[writing-mode:vertical-rl]">
          {t('title')}
        </h2>

        <Reveal>
          <div ref={emblaRef} className="overflow-hidden">
            <ul className="flex gap-6">
              {projects.map((project) => (
                <li key={project.slug} className="min-w-0 shrink-0 grow-0 basis-[85%] md:basis-[48%] lg:basis-[40%]">
                  <ProjectCard project={project} sizes={SLIDE_SIZES} headingLevel="h3" />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          {hasNav ? (
            <div className="flex items-center gap-4">
              <button type="button" onClick={() => emblaApi?.scrollPrev()} disabled={!canPrev} aria-label={t('previous')} className={arrowClasses}>
                <ArrowLeft className="size-5" aria-hidden />
              </button>
              <ol className="flex items-center gap-2">
                {Array.from({ length: snapCount }, (_, index) => (
                  <li key={index}>
                    <button
                      type="button"
                      onClick={() => emblaApi?.scrollTo(index)}
                      aria-label={t('goTo', { index: index + 1 })}
                      aria-current={index === selected ? 'true' : undefined}
                      className="relative h-2 w-2 rounded-full before:absolute before:-inset-2 before:content-[''] bg-fg-smooth transition-[width,background-color] duration-300 ease-out aria-[current=true]:w-10 aria-[current=true]:bg-fg dark:aria-[current=true]:bg-primary"
                    />
                  </li>
                ))}
              </ol>
              <button type="button" onClick={() => emblaApi?.scrollNext()} disabled={!canNext} aria-label={t('next')} className={arrowClasses}>
                <ArrowRight className="size-5" aria-hidden />
              </button>
            </div>
          ) : (
            <span />
          )}
          <Link href="/projetos" className={buttonClasses()}>
            {t('seeMore')}
            <ArrowRight className={buttonIconClasses} aria-hidden />
          </Link>
        </div>
      </Container>
    </section>
  );
}
