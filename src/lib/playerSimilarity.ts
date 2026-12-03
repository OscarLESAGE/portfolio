export type PlayerRole = 'Mid' | 'Jungle';

export interface PlayerMetrics {
  csPerMin: number;
  visionScore: number;
  damageShare: number;
  earlyImpact: number;
  survivability: number;
  killParticipation: number;
}

export interface PlayerProfile {
  id: string;
  handle: string;
  league: string;
  patch: string;
  role: PlayerRole;
  archetype: string;
  metrics: PlayerMetrics;
}

export interface MetricDelta {
  key: keyof PlayerMetrics;
  label: string;
  valueA: number;
  valueB: number;
  /** Signed difference: valueA - valueB */
  diff: number;
  absDiff: number;
}

export interface SimilarityResult {
  similarityPct: number;
  deltas: MetricDelta[];
}

export const METRIC_LABELS: Record<keyof PlayerMetrics, string> = {
  csPerMin: 'Farm (CS/min)',
  visionScore: 'Vision / min',
  damageShare: 'Part dégâts',
  earlyImpact: 'Impact early',
  survivability: 'Survivabilité',
  killParticipation: 'Kill participation',
};

export const METRIC_KEYS: (keyof PlayerMetrics)[] = [
  'csPerMin',
  'visionScore',
  'damageShare',
  'earlyImpact',
  'survivability',
  'killParticipation',
];

/**
 * Jeu de données d'aperçu structuré selon le schéma cible de League of Data
 * (percentiles normalisés 0..100 par rôle, ligue et patch).
 */
export const SAMPLE_PLAYERS: PlayerProfile[] = [
  {
    id: 'mid-kestrel',
    handle: 'Kestrel',
    league: 'LFL',
    patch: '14.22',
    role: 'Mid',
    archetype: 'Contrôle & Scaling',
    metrics: {
      csPerMin: 91,
      visionScore: 74,
      damageShare: 88,
      earlyImpact: 58,
      survivability: 84,
      killParticipation: 76,
    },
  },
  {
    id: 'mid-vesper',
    handle: 'Vesper',
    league: 'LEC',
    patch: '14.22',
    role: 'Mid',
    archetype: 'Playmaker / Roam',
    metrics: {
      csPerMin: 72,
      visionScore: 81,
      damageShare: 74,
      earlyImpact: 92,
      survivability: 69,
      killParticipation: 89,
    },
  },
  {
    id: 'mid-orion',
    handle: 'Orion',
    league: 'LFL',
    patch: '14.22',
    role: 'Mid',
    archetype: 'Contrôle équilibré',
    metrics: {
      csPerMin: 86,
      visionScore: 78,
      damageShare: 84,
      earlyImpact: 64,
      survivability: 80,
      killParticipation: 79,
    },
  },
  {
    id: 'jg-drake',
    handle: 'Drakkar',
    league: 'LEC',
    patch: '14.22',
    role: 'Jungle',
    archetype: 'Tempo Early & Gank',
    metrics: {
      csPerMin: 61,
      visionScore: 88,
      damageShare: 52,
      earlyImpact: 94,
      survivability: 71,
      killParticipation: 91,
    },
  },
  {
    id: 'jg-sylas',
    handle: 'Norden',
    league: 'LFL',
    patch: '14.22',
    role: 'Jungle',
    archetype: 'Carry Farm & Objectifs',
    metrics: {
      csPerMin: 89,
      visionScore: 76,
      damageShare: 79,
      earlyImpact: 63,
      survivability: 82,
      killParticipation: 72,
    },
  },
  {
    id: 'jg-kuro',
    handle: 'Soren',
    league: 'LCK CL',
    patch: '14.22',
    role: 'Jungle',
    archetype: 'Contrôle & Vision',
    metrics: {
      csPerMin: 68,
      visionScore: 93,
      damageShare: 55,
      earlyImpact: 87,
      survivability: 78,
      killParticipation: 88,
    },
  },
];

export function filterPlayersByRole(
  players: PlayerProfile[],
  role: PlayerRole,
): PlayerProfile[] {
  return players.filter((player) => player.role === role);
}

/**
 * Calcule une similarité combinant proximité de forme (cosinus) et proximité
 * d'amplitude (distance L1 normalisée) sur les 6 axes percentiles (0..100).
 */
export function computePlayerSimilarity(
  a: PlayerProfile,
  b: PlayerProfile,
): SimilarityResult {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  let totalAbsDiff = 0;

  const deltas: MetricDelta[] = METRIC_KEYS.map((key) => {
    const valueA = a.metrics[key];
    const valueB = b.metrics[key];
    dot += valueA * valueB;
    normA += valueA * valueA;
    normB += valueB * valueB;

    const diff = valueA - valueB;
    const absDiff = Math.abs(diff);
    totalAbsDiff += absDiff;

    return {
      key,
      label: METRIC_LABELS[key],
      valueA,
      valueB,
      diff,
      absDiff,
    };
  });

  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  const cosine = denom === 0 ? 0 : dot / denom;
  const meanProximity = 1 - totalAbsDiff / (METRIC_KEYS.length * 100);
  const combined = 0.55 * cosine + 0.45 * meanProximity;
  const similarityPct = Math.round(Math.max(0, Math.min(1, combined)) * 100);

  deltas.sort((left, right) => right.absDiff - left.absDiff);

  return {
    similarityPct,
    deltas,
  };
}
