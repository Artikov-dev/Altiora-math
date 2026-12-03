// src/lib/liveProctoringState.ts
// In-memory real-time state for Teacher Live Proctoring Room

export interface HeartbeatRecord {
  lastPing: number;
  currentQuestionIndex?: number;
  isAway?: boolean;
}

declare global {
  // eslint-disable-next-line no-var
  var _liveHeartbeats: Map<string, HeartbeatRecord> | undefined;
  // eslint-disable-next-line no-var
  var _pendingWarnings: Map<string, string> | undefined;
}

export const liveHeartbeats: Map<string, HeartbeatRecord> =
  globalThis._liveHeartbeats || (globalThis._liveHeartbeats = new Map());

export const pendingWarnings: Map<string, string> =
  globalThis._pendingWarnings || (globalThis._pendingWarnings = new Map());

/**
 * Removes heartbeat entries older than maxAgeMs to keep memory bounded.
 */
export function pruneStaleHeartbeats(maxAgeMs: number = 10 * 60 * 1000, now: number = Date.now()): number {
  let removed = 0;
  liveHeartbeats.forEach((record, attemptId) => {
    if (now - record.lastPing > maxAgeMs) {
      liveHeartbeats.delete(attemptId);
      removed++;
    }
  });
  return removed;
}
