import { describe, expect, it } from 'vitest';
import {
  SAMPLE_PLAYERS,
  computePlayerSimilarity,
  filterPlayersByRole,
  type PlayerProfile,
} from './playerSimilarity';

function getPlayer(index: number): PlayerProfile {
  const player = SAMPLE_PLAYERS[index];
  if (!player) {
    throw new Error(`Missing test fixture at index ${index}`);
  }
  return player;
}

describe('playerSimilarity', () => {
  it('returns 100% similarity and zero deltas for identical profiles', () => {
    const kestrel = getPlayer(0);
    const result = computePlayerSimilarity(kestrel, kestrel);

    expect(result.similarityPct).toBe(100);
    expect(result.deltas).toHaveLength(6);
    for (const delta of result.deltas) {
      expect(delta.diff).toBe(0);
      expect(delta.absDiff).toBe(0);
    }
  });

  it('is symmetric and bounded within [0, 100]', () => {
    const a = getPlayer(0);
    const b = getPlayer(1);

    const forward = computePlayerSimilarity(a, b);
    const backward = computePlayerSimilarity(b, a);

    expect(forward.similarityPct).toBe(backward.similarityPct);
    expect(forward.similarityPct).toBeGreaterThanOrEqual(0);
    expect(forward.similarityPct).toBeLessThanOrEqual(100);
  });

  it('ranks the largest metric gap first with accurate signed diffs', () => {
    const kestrel = getPlayer(0); // earlyImpact: 58, csPerMin: 91
    const vesper = getPlayer(1); // earlyImpact: 92, csPerMin: 72

    const result = computePlayerSimilarity(kestrel, vesper);
    const biggest = result.deltas[0];

    expect(biggest).toBeDefined();
    expect(biggest?.key).toBe('earlyImpact');
    expect(biggest?.diff).toBe(58 - 92);
    expect(biggest?.absDiff).toBe(34);
  });

  it('filters sample players strictly by role', () => {
    const mids = filterPlayersByRole(SAMPLE_PLAYERS, 'Mid');
    const junglers = filterPlayersByRole(SAMPLE_PLAYERS, 'Jungle');

    expect(mids.length).toBeGreaterThan(0);
    expect(junglers.length).toBeGreaterThan(0);
    expect(mids.every((p) => p.role === 'Mid')).toBe(true);
    expect(junglers.every((p) => p.role === 'Jungle')).toBe(true);
  });
});
