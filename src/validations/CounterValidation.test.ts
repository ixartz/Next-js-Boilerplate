import { describe, expect, it } from 'vitest';
import { CounterValidation } from './CounterValidation';

describe('counter increment validation', () => {
  it('rejects a fractional increment within range', () => {
    expect(CounterValidation.safeParse({ increment: 1.5 }).success).toBeFalsy();
  });

  it.each([1, 2, 3])('accepts the whole-number increment %i', (increment) => {
    expect(CounterValidation.safeParse({ increment }).success).toBeTruthy();
  });
});
