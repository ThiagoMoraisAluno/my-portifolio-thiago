import { describe, expect, it } from 'vitest';
import { DIRECTION_DELTA, SCROLLED_THRESHOLD, nextHeaderState, type HeaderState } from './header-state';

const top: HeaderState = { hidden: false, scrolled: false };
const below = SCROLLED_THRESHOLD + 200;

describe('nextHeaderState', () => {
  it('stays visible and not scrolled near the top', () => {
    expect(nextHeaderState(top, 0, SCROLLED_THRESHOLD)).toBe(top);
  });

  it('marks scrolled after the threshold', () => {
    expect(nextHeaderState(top, 0, below).scrolled).toBe(true);
  });

  it('hides when scrolling down more than the delta', () => {
    const state = { hidden: false, scrolled: true };
    expect(nextHeaderState(state, below, below + DIRECTION_DELTA + 1)).toEqual({ hidden: true, scrolled: true });
  });

  it('shows again when scrolling up more than the delta', () => {
    const state = { hidden: true, scrolled: true };
    expect(nextHeaderState(state, below, below - DIRECTION_DELTA - 1)).toEqual({ hidden: false, scrolled: true });
  });

  it('ignores movements smaller than the delta', () => {
    const state = { hidden: true, scrolled: true };
    expect(nextHeaderState(state, below, below - 2)).toBe(state);
  });

  it('always shows when back at the top, even scrolling down', () => {
    const state = { hidden: true, scrolled: true };
    expect(nextHeaderState(state, 0, 10)).toEqual({ hidden: false, scrolled: false });
  });

  it('returns the same object when nothing changes', () => {
    const state = { hidden: false, scrolled: true };
    expect(nextHeaderState(state, below, below)).toBe(state);
  });
});
