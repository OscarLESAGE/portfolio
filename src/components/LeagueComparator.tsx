import { useMemo, useState } from 'react';
import {
  METRIC_KEYS,
  METRIC_LABELS,
  SAMPLE_PLAYERS,
  computePlayerSimilarity,
  filterPlayersByRole,
  type PlayerProfile,
  type PlayerRole,
} from '../lib/playerSimilarity';

const DBT_SQL_SNIPPET = `-- models/marts/mart_player_profiles.sql
with player_agg as (
  select
    player_id,
    role,
    league,
    patch,
    count(*)                                    as games_played,
    avg(cs_per_min)                             as avg_cs_per_min,
    avg(vision_score_per_min)                   as avg_vision_score,
    avg(damage_share)                           as avg_damage_share,
    avg(early_gold_xp_diff_15)                  as avg_early_impact,
    avg(1.0 / nullif(deaths_per_game, 0))       as raw_survivability,
    avg(kill_participation)                     as avg_kill_participation
  from {{ ref('stg_match_participants') }}
  where match_duration_sec >= 900
  group by 1, 2, 3, 4
  having count(*) >= 10
)

select
  player_id,
  role,
  league,
  patch,
  round(percent_rank() over (partition by role, patch order by avg_cs_per_min) * 100)         as cs_per_min_pct,
  round(percent_rank() over (partition by role, patch order by avg_vision_score) * 100)       as vision_score_pct,
  round(percent_rank() over (partition by role, patch order by avg_damage_share) * 100)       as damage_share_pct,
  round(percent_rank() over (partition by role, patch order by avg_early_impact) * 100)       as early_impact_pct,
  round(percent_rank() over (partition by role, patch order by raw_survivability) * 100)      as survivability_pct,
  round(percent_rank() over (partition by role, patch order by avg_kill_participation) * 100) as kill_participation_pct
from player_agg;`;

const CX = 150;
const CY = 150;
const MAX_R = 96;

function polarToCartesian(angleRad: number, radius: number): { x: number; y: number } {
  return {
    x: CX + radius * Math.cos(angleRad),
    y: CY + radius * Math.sin(angleRad),
  };
}

function buildPolygonPoints(profile: PlayerProfile): string {
  return METRIC_KEYS.map((key, index) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / METRIC_KEYS.length;
    const ratio = profile.metrics[key] / 100;
    const { x, y } = polarToCartesian(angle, ratio * MAX_R);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
}

export function LeagueComparator() {
  const [role, setRole] = useState<PlayerRole>('Mid');
  const [showSql, setShowSql] = useState<boolean>(false);

  const rolePlayers = useMemo(
    () => filterPlayersByRole(SAMPLE_PLAYERS, role),
    [role],
  );

  const [playerAId, setPlayerAId] = useState<string>(rolePlayers[0]?.id ?? '');
  const [playerBId, setPlayerBId] = useState<string>(rolePlayers[1]?.id ?? '');

  const playerA =
    rolePlayers.find((p) => p.id === playerAId) ?? rolePlayers[0]!;
  const playerB =
    rolePlayers.find((p) => p.id === playerBId) ?? rolePlayers[1] ?? rolePlayers[0]!;

  const comparison = useMemo(
    () => computePlayerSimilarity(playerA, playerB),
    [playerA, playerB],
  );

  const handleRoleChange = (nextRole: PlayerRole) => {
    setRole(nextRole);
    const nextList = filterPlayersByRole(SAMPLE_PLAYERS, nextRole);
    if (nextList[0]) setPlayerAId(nextList[0].id);
    if (nextList[1]) setPlayerBId(nextList[1].id);
  };

  return (
    <div className="border border-rule bg-surface-elevated">
      {/* Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule bg-surface/70 px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            Rôle :
          </span>
          {(['Mid', 'Jungle'] as PlayerRole[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => handleRoleChange(item)}
              className={[
                'px-3 py-1 font-mono text-xs border cursor-pointer transition-colors',
                role === item
                  ? 'border-ink bg-ink text-paper'
                  : 'border-rule bg-paper text-ink-muted hover:text-ink',
              ].join(' ')}
            >
              {item}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowSql((prev) => !prev)}
          className="border border-rule bg-paper px-3 py-1 font-mono text-xs text-ink hover:border-ink cursor-pointer transition-colors"
        >
          {showSql ? '← Voir le comparateur visuel' : 'Inspecter le modèle SQL / dbt'}
        </button>
      </div>

      {showSql ? (
        <div className="p-4 sm:p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-accent">
              Modèle analytique cible — percentiles par rôle &amp; patch
            </span>
            <span className="font-mono text-[11px] text-ink-muted">
              Tests dbt : not_null · unique(player_id, role, patch) · accepted_range(0..100)
            </span>
          </div>
          <pre className="overflow-x-auto border border-rule bg-ink p-4 font-mono text-xs leading-relaxed text-paper">
            <code>{DBT_SQL_SNIPPET}</code>
          </pre>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Radar Chart */}
          <div className="flex flex-col items-center justify-center border-b border-rule p-5 sm:p-6 lg:col-span-5 lg:border-b-0 lg:border-r">
            <div className="mb-4 grid w-full grid-cols-2 gap-3">
              <label className="block">
                <span className="block font-mono text-[10px] uppercase tracking-widest text-accent">
                  Joueur A (Vermillon)
                </span>
                <select
                  value={playerA.id}
                  onChange={(e) => setPlayerAId(e.target.value)}
                  className="mt-1 w-full border border-rule bg-paper px-2.5 py-1.5 font-mono text-xs text-ink"
                >
                  {rolePlayers.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.handle} ({p.league})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="block font-mono text-[10px] uppercase tracking-widest text-ink">
                  Joueur B (Carbone)
                </span>
                <select
                  value={playerB.id}
                  onChange={(e) => setPlayerBId(e.target.value)}
                  className="mt-1 w-full border border-rule bg-paper px-2.5 py-1.5 font-mono text-xs text-ink"
                >
                  {rolePlayers.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.handle} ({p.league})
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <svg
              viewBox="0 0 300 300"
              className="w-full max-w-[290px] h-auto"
              role="img"
              aria-label={`Radar comparatif entre ${playerA.handle} et ${playerB.handle}`}
            >
              {/* Concentric percentile rings */}
              {[0.25, 0.5, 0.75, 1].map((level) => {
                const pts = METRIC_KEYS.map((_, idx) => {
                  const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / METRIC_KEYS.length;
                  const { x, y } = polarToCartesian(angle, level * MAX_R);
                  return `${x.toFixed(1)},${y.toFixed(1)}`;
                }).join(' ');
                return (
                  <polygon
                    key={level}
                    points={pts}
                    fill="none"
                    stroke="#D6D0C4"
                    strokeWidth={1}
                  />
                );
              })}

              {/* Radial axis lines & labels */}
              {METRIC_KEYS.map((key, idx) => {
                const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / METRIC_KEYS.length;
                const outer = polarToCartesian(angle, MAX_R);
                const labelPos = polarToCartesian(angle, MAX_R + 22);
                return (
                  <g key={key}>
                    <line
                      x1={CX}
                      y1={CY}
                      x2={outer.x}
                      y2={outer.y}
                      stroke="#D6D0C4"
                      strokeWidth={1}
                    />
                    <text
                      x={labelPos.x}
                      y={labelPos.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="fill-[#555A64] font-mono text-[9px]"
                    >
                      {METRIC_LABELS[key]}
                    </text>
                  </g>
                );
              })}

              {/* Player B polygon */}
              <polygon
                points={buildPolygonPoints(playerB)}
                fill="rgba(18, 20, 23, 0.10)"
                stroke="#121417"
                strokeWidth={1.75}
              />

              {/* Player A polygon */}
              <polygon
                points={buildPolygonPoints(playerA)}
                fill="rgba(200, 67, 26, 0.16)"
                stroke="#C8431A"
                strokeWidth={2}
              />
            </svg>
          </div>

          {/* Right: Similarity Score & Axis Deltas */}
          <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7">
            <div className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Indice de similarité ({role} · Patch {playerA.patch})
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-serif text-4xl text-ink">
                      {comparison.similarityPct} %
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      {playerA.handle} ({playerA.archetype}) vs {playerB.handle} ({playerB.archetype})
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  Écarts par axe (percentiles normalisés 0–100, triés par amplitude)
                </div>

                {comparison.deltas.map((delta) => {
                  const leader =
                    delta.diff === 0
                      ? 'Égalité'
                      : delta.diff > 0
                        ? `${playerA.handle} +${delta.diff}`
                        : `${playerB.handle} +${Math.abs(delta.diff)}`;

                  return (
                    <div
                      key={delta.key}
                      className="grid grid-cols-12 items-center gap-2 border border-rule bg-paper px-3 py-2 font-mono text-xs"
                    >
                      <span className="col-span-5 text-ink">{delta.label}</span>
                      <span className="col-span-3 text-right text-ink-muted">
                        <span className="text-accent font-semibold">{delta.valueA}</span>
                        {' / '}
                        <span className="text-ink font-semibold">{delta.valueB}</span>
                      </span>
                      <span
                        className={[
                          'col-span-4 text-right text-[11px]',
                          delta.diff > 0
                            ? 'text-accent'
                            : delta.diff < 0
                              ? 'text-ink'
                              : 'text-ink-muted',
                        ].join(' ')}
                      >
                        {leader}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="mt-5 border-t border-rule pt-3 font-mono text-[11px] text-ink-muted">
              Jeu de données d’aperçu structuré (schéma cible League of Data) — calcul de similarité testé unitairement dans{' '}
              <code className="text-ink">src/lib/playerSimilarity.test.ts</code>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
