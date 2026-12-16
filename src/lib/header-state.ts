export type HeaderState = { hidden: boolean; scrolled: boolean };

/** Acima disso (px) o header vira pílula e pode se esconder. */
export const SCROLLED_THRESHOLD = 80;
/** Movimento mínimo (px) para trocar de direção, evita tremedeira. */
export const DIRECTION_DELTA = 8;

export function nextHeaderState(prev: HeaderState, lastY: number, y: number): HeaderState {
  const scrolled = y > SCROLLED_THRESHOLD;
  let hidden = prev.hidden;

  if (!scrolled) hidden = false;
  else if (y - lastY > DIRECTION_DELTA) hidden = true;
  else if (lastY - y > DIRECTION_DELTA) hidden = false;

  if (hidden === prev.hidden && scrolled === prev.scrolled) return prev;
  return { hidden, scrolled };
}
