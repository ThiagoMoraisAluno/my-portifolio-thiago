import { describe, expect, it } from 'vitest';
import en from '../../messages/en.json';
import pt from '../../messages/pt.json';
import { flattenKeys } from './flatten-keys';

describe('flattenKeys', () => {
  it('flattens nested objects into dotted keys', () => {
    expect(flattenKeys({ a: { b: 'x', c: { d: 'y' } }, e: 'z' })).toEqual(['a.b', 'a.c.d', 'e']);
  });

  it('returns an empty list for an empty object', () => {
    expect(flattenKeys({})).toEqual([]);
  });
});

describe('messages', () => {
  it('pt and en define exactly the same keys', () => {
    expect(flattenKeys(en).sort()).toEqual(flattenKeys(pt).sort());
  });

  it('have no empty strings', () => {
    const values = (obj: unknown): string[] =>
      typeof obj === 'string' ? [obj] : Object.values(obj as Record<string, unknown>).flatMap(values);
    expect(values(pt).filter((v) => v.trim() === '')).toEqual([]);
    expect(values(en).filter((v) => v.trim() === '')).toEqual([]);
  });
});
