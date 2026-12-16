'use client';

import type { MouseEvent, ReactNode } from 'react';
import { getLenis } from './lenis-store';

type Props = {
  anchor: string;
  className?: string;
  'aria-label'?: string;
  /** Move o foco para o alvo (skip link). O alvo precisa de `tabIndex={-1}`. */
  focusTarget?: boolean;
  children: ReactNode;
};

/**
 * Link para uma seção da página atual.
 *
 * Um clique nativo em `#ancora` cria uma entrada de histórico sem o estado do roteador do Next; o
 * Next ignora `popstate` com estado nulo, então o `router.back()` do modal de projeto voltava para
 * essa entrada sem desmontar o modal (ficava aberto, invisível e bloqueando a página). Aqui a
 * entrada é criada com `history.pushState`, que o Next intercepta e completa com o próprio estado,
 * e a rolagem é feita pelo Lenis (ou nativamente, que respeita `scroll-padding-top`).
 */
export function AnchorLink({ anchor, focusTarget = false, children, ...rest }: Props) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const target = document.getElementById(anchor);
    if (!target) return;
    event.preventDefault();
    if (window.location.hash !== `#${anchor}`) window.history.pushState(null, '', `#${anchor}`);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target);
    else target.scrollIntoView();
    if (focusTarget) target.focus({ preventScroll: true });
  };

  return (
    <a href={`#${anchor}`} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}
