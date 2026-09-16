import { describe, it, expect } from 'vitest';
import { generateTestCode, sanitizeTestCode } from '../codeGenerator';

describe('generateTestCode', () => {
  it('generates a 6-character code by default', () => {
    const code = generateTestCode();
    expect(code).toHaveLength(6);
  });

  it('supports custom lengths and clamps invalid lengths to at least 1', () => {
    expect(generateTestCode(8)).toHaveLength(8);
    expect(generateTestCode(0)).toHaveLength(1);
    expect(generateTestCode(-3)).toHaveLength(1);
  });

  it('uses only non-ambiguous uppercase alphanumeric characters', () => {
    const allowedPattern = /^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]+$/;
    for (let i = 0; i < 50; i++) {
      const code = generateTestCode();
      expect(code).toMatch(allowedPattern);
      expect(code).not.toMatch(/[01IO]/);
    }
  });

  it('sanitizes user-entered test codes by trimming and uppercasing', () => {
    expect(sanitizeTestCode(' mth-101 ')).toBe('MTH101');
    expect(sanitizeTestCode('ab 23!')).toBe('AB23');
  });
});
