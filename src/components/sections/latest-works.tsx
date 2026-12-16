'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { Reveal } from '@/components/motion/reveal';
import { Tag } from '@/components/ui/tag';
import { buttonClasses } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Link } from '@/i18n/navigation';
import type { ProjectSummary } from '@/lib/projects';

/**
 * Carrossel dos últimos trabalhos, como na referência: cards encavalados em 84%,
 * o ativo em tamanho cheio com título e tags; as setas e as bolinhas trocam o ativo
 * (dando a volta nas pontas) e centralizam a rolagem nele.
 */
export function LatestWorks({ projects }: { projects: ProjectSummary[] }) {
  const t = useTranslations('Works');
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const count = projects.length;

  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[active] as HTMLElement | undefined;
    if (!list || !item) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollTo({
      left: item.offsetLeft + item.offsetWidth / 2 - list.clientWidth / 2,
      behavior: reduce ? 'auto' : 'smooth',
    });
  }, [active]);

  const go = (step: number) => setActive((current) => (current + step + count) % count);

  const arrows =
    count > 1 ? (
      <div className="works-arrows">
        <button type="button" onClick={() => go(-1)} aria-label={t('previous')} className={buttonClasses('icon')}>
          <ArrowLeft className="size-6" aria-hidden />
        </button>
        <button type="button" onClick={() => go(1)} aria-label={t('next')} className={buttonClasses('icon')}>
          <ArrowRight className="size-6" aria-hidden />
        </button>
      </div>
    ) : null;

  return (
    <section id="projetos" className="relative py-24">
      <h2 className="works-title font-display text-4xl font-bold uppercase">{t('title')}</h2>

      <Reveal className="relative">
        <ul ref={listRef} className="works-list">
          {projects.map((project, index) => (
            <li key={project.slug} className="works-item">
              <article className="works-card" data-active={index === active || undefined}>
                <Link href={`/projetos/${project.slug}`} scroll={false} className="block rounded-xl">
                  <div className="works-cover">
                    <Image
                      src={project.cover}
                      alt=""
                      sizes="380px"
                      placeholder="blur"
                      className="aspect-square w-full object-cover"
                    />
                  </div>
                  <div className="works-info">
                    <h3 className="mb-2 mt-5 font-display text-xl font-semibold leading-7">{project.summary}</h3>
                    <p className="py-1 text-sm uppercase text-fg-smooth">{project.title}</p>
                  </div>
                </Link>
                <ul className="works-info my-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li key={tag}>
                      <Tag>{tag}</Tag>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
        <div className="max-sm:hidden">{arrows}</div>
      </Reveal>

      <Container className="flex items-center justify-between gap-6 max-sm:flex-col max-sm:gap-10">
        <div className="contents sm:hidden">{arrows}</div>
        {count > 1 ? (
          <ol className="flex items-center gap-3 sm:gap-5">
            {projects.map((project, index) => (
              <li key={project.slug}>
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={project.title}
                  aria-current={index === active ? 'true' : undefined}
                  className="works-bullet"
                />
              </li>
            ))}
          </ol>
        ) : (
          <span />
        )}
        <Link href="/projetos" className={buttonClasses('outline')}>
          {t('seeMore')}
          <ArrowRight className="size-5" aria-hidden />
        </Link>
      </Container>
    </section>
  );
}
