import { describe, it, expect } from 'vitest';
import { formatDuration, formatDurationUz, calculatePercentage } from '../formatters';

describe('formatters', () => {
  describe('formatDuration', () => {
    it('formats seconds as MM:SS and clamps negatives to 00:00', () => {
      expect(formatDuration(0)).toBe('00:00');
      expect(formatDuration(65)).toBe('01:05');
      expect(formatDuration(600)).toBe('10:00');
      expect(formatDuration(-15)).toBe('00:00');
    });
  });

  describe('formatDurationUz', () => {
    it('formats seconds in Uzbek minutes and seconds', () => {
      expect(formatDurationUz(125)).toBe('2 daq 5 son');
      expect(formatDurationUz(0)).toBe('0 daq 0 son');
    });
  });

  describe('calculatePercentage', () => {
    it('computes rounded percentages and handles zero maxScore safely', () => {
      expect(calculatePercentage(8, 10)).toBe(80);
      expect(calculatePercentage(0, 0)).toBe(0);
      expect(calculatePercentage(12, 10)).toBe(100);
      expect(calculatePercentage(-2, 10)).toBe(0);
    });
  });
});
