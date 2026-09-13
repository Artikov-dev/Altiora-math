import { describe, it, expect } from 'vitest';
import { formatDuration } from '../formatters';

describe('formatters', () => {
  describe('formatDuration', () => {
    it('formats seconds as MM:SS and clamps negatives to 00:00', () => {
      expect(formatDuration(0)).toBe('00:00');
      expect(formatDuration(65)).toBe('01:05');
      expect(formatDuration(600)).toBe('10:00');
      expect(formatDuration(-15)).toBe('00:00');
    });
  });
});
