/**
 * Formats seconds into MM:SS countdown string.
 */
export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Formats seconds into readable Uzbek duration (e.g. "5 daq 12 son").
 */
export function formatDurationUz(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins} daq ${secs} son`;
}

/**
 * Safely computes a rounded percentage between 0 and 100.
 */
export function calculatePercentage(score: number, maxScore: number): number {
  if (!maxScore || maxScore <= 0) return 0;
  const raw = Math.round((score / maxScore) * 100);
  return Math.min(100, Math.max(0, raw));
}

/**
 * Formats byte count into a human-readable size string (B, KB, MB).
 */
export function formatFileSize(bytes: number): string {
  const safe = Math.max(0, bytes);
  if (safe < 1024) return `${safe} B`;
  if (safe < 1024 * 1024) return `${(safe / 1024).toFixed(1)} KB`;
  return `${(safe / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Returns an Uzbek grading label based on percentage score.
 */
export function getGradeLabel(percentage: number): string {
  if (percentage >= 86) return "A'lo";
  if (percentage >= 71) return 'Yaxshi';
  if (percentage >= 56) return 'Qoniqarli';
  return 'Qoniqarsiz';
}
