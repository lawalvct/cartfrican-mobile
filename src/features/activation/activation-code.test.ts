import { formatActivationCode } from './activation-code';
import { describe, expect, it } from '@jest/globals';

describe('formatActivationCode', () => {
  it('normalizes pasted text into the server activation-code format', () => {
    expect(formatActivationCode(' 12a34 56-78 ')).toBe('1234-5678');
  });

  it('caps input at eight digits without inventing a new code', () => {
    expect(formatActivationCode('123456789999')).toBe('1234-5678');
    expect(formatActivationCode('123')).toBe('123');
  });
});
