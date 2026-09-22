import { describe, it, expect } from 'vitest';
import { formatDuration, formatDurationUz, calculatePercentage, formatFileSize, getGradeLabel } from '../formatters';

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

  describe('formatFileSize', () => {
    it('formats bytes, kilobytes, and megabytes', () => {
      expect(formatFileSize(500)).toBe('500 B');
      expect(formatFileSize(2048)).toBe('2.0 KB');
      expect(formatFileSize(1.5 * 1024 * 1024)).toBe('1.5 MB');
    });
  });

  describe('getGradeLabel', () => {
    it('returns Uzbek grade labels for score thresholds', () => {
      expect(getGradeLabel(95)).toBe("A'lo");
      expect(getGradeLabel(75)).toBe('Yaxshi');
      expect(getGradeLabel(60)).toBe('Qoniqarli');
      expect(getGradeLabel(40)).toBe('Qoniqarsiz');
    });
  });
});
