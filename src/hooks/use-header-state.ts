'use client';

import { useEffect, useState } from 'react';
import { DIRECTION_DELTA, SCROLLED_THRESHOLD, nextHeaderState, type HeaderState } from '@/lib/header-state';

export function useHeaderState(): HeaderState {
  const [state, setState] = useState<HeaderState>({ hidden: false, scrolled: false });

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      // Captura o valor: o React pode rodar o updater depois que `lastY` já mudou.
      const fromY = lastY;
      setState((prev) => nextHeaderState(prev, fromY, y));
      if (Math.abs(y - lastY) > DIRECTION_DELTA || y <= SCROLLED_THRESHOLD) lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return state;
}
