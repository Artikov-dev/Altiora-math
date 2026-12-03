import { describe, it, expect, beforeEach } from 'vitest';
import { liveHeartbeats, pruneStaleHeartbeats } from '../liveProctoringState';

describe('liveProctoringState', () => {
  beforeEach(() => {
    liveHeartbeats.clear();
  });

  it('prunes only heartbeat records older than maxAgeMs', () => {
    const now = 1_000_000;
    liveHeartbeats.set('fresh', { lastPing: now - 5_000, currentQuestionIndex: 2, isAway: false });
    liveHeartbeats.set('stale', { lastPing: now - 700_000, currentQuestionIndex: 0, isAway: true });

    const removed = pruneStaleHeartbeats(600_000, now);

    expect(removed).toBe(1);
    expect(liveHeartbeats.has('fresh')).toBe(true);
    expect(liveHeartbeats.has('stale')).toBe(false);
  });
});
