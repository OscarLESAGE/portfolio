import { useMemo, useState } from 'react';
import {
  PIPELINE_SYSTEMS,
  type PipelineId,
  type PipelineNode,
} from '../data/pipelines';

const NODE_WIDTH = 136;
const NODE_HEIGHT = 64;

function buildEdgePath(from: PipelineNode, to: PipelineNode): string {
  const dx = to.x - from.x;
  const dy = to.y - from.y;

  // Vertical / diagonal branch (e.g. ElasticSearch -> Kibana / Slack)
  if (Math.abs(dy) > 40) {
    const startX = from.x;
    const startY = from.y + NODE_HEIGHT / 2;
    const endX = to.x;
    const endY = to.y - NODE_HEIGHT / 2;
    const midY = (startY + endY) / 2;
    return `M ${startX} ${startY} C ${startX} ${midY}, ${endX} ${midY}, ${endX} ${endY}`;
  }

  // Horizontal flow
  const startX = from.x + (dx >= 0 ? NODE_WIDTH / 2 : -NODE_WIDTH / 2);
  const startY = from.y;
  const endX = to.x - (dx >= 0 ? NODE_WIDTH / 2 : -NODE_WIDTH / 2);
  const endY = to.y;
  const midX = (startX + endX) / 2;
  return `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;
}

export function PipelineExplorer() {
  const [activeSystemId, setActiveSystemId] = useState<PipelineId>('idm-prebid');
  const system = useMemo(
    () => PIPELINE_SYSTEMS.find((item) => item.id === activeSystemId) ?? PIPELINE_SYSTEMS[0]!,
    [activeSystemId],
  );

  const [selectedNodeId, setSelectedNodeId] = useState<string>(system.nodes[0]!.id);

  const activeNode = useMemo(
    () => system.nodes.find((n) => n.id === selectedNodeId) ?? system.nodes[0]!,
    [system, selectedNodeId],
  );

  const nodeIndex = system.nodes.findIndex((n) => n.id === activeNode.id);

  const handleSystemSwitch = (id: PipelineId) => {
    setActiveSystemId(id);
    const nextSystem = PIPELINE_SYSTEMS.find((item) => item.id === id);
    if (nextSystem?.nodes[0]) {
      setSelectedNodeId(nextSystem.nodes[0].id);
    }
  };

  const stepNode = (delta: number) => {
    const count = system.nodes.length;
    const nextIdx = (nodeIndex + delta + count) % count;
    const nextNode = system.nodes[nextIdx];
    if (nextNode) {
      setSelectedNodeId(nextNode.id);
    }
  };

  return (
    <div className="border border-rule bg-surface-elevated">
      {/* System selector bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule bg-surface/70 px-4 py-3 sm:px-6">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Architectures pipeline">
          {PIPELINE_SYSTEMS.map((sys) => {
            const isSelected = sys.id === system.id;
            return (
              <button
                key={sys.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSystemSwitch(sys.id)}
                className={[
                  'px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer border',
                  isSelected
                    ? 'border-ink bg-ink text-paper'
                    : 'border-rule bg-paper text-ink-muted hover:text-ink hover:border-ink/40',
                ].join(' ')}
              >
                {sys.tabLabel}
              </button>
            );
          })}
        </div>

        <span
          className={[
            'inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] border',
            system.isLive
              ? 'border-live/30 bg-live-soft text-live'
              : 'border-accent/30 bg-accent-soft text-accent',
          ].join(' ')}
        >
          <span
            className={['h-1.5 w-1.5 rounded-full', system.isLive ? 'bg-live' : 'bg-accent'].join(' ')}
            aria-hidden="true"
          />
          {system.status}
        </span>
      </div>

      {/* Telemetry strip */}
      <div className="grid grid-cols-2 border-b border-rule lg:grid-cols-4">
        {system.telemetry.map((metric, idx) => (
          <div
            key={metric.label}
            className={[
              'px-4 py-3 sm:px-6',
              idx % 2 === 0 ? 'border-r border-rule' : 'lg:border-r lg:border-rule',
              idx < 2 ? 'border-b border-rule lg:border-b-0' : '',
              idx === 3 ? 'lg:border-r-0' : '',
            ].join(' ')}
          >
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              {metric.label}
            </div>
            <div className="mt-1 font-mono text-xs font-semibold text-ink sm:text-sm">
              {metric.value}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Blueprint + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: SVG Architecture Canvas */}
        <div className="blueprint-grid flex flex-col justify-between border-b border-rule p-4 sm:p-6 lg:col-span-7 lg:border-b-0 lg:border-r">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="font-mono text-[11px] text-ink-muted">
              Cliquez sur un nœud du pipeline pour inspecter ses contraintes et arbitrages.
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepNode(-1)}
                aria-label="Nœud précédent"
                className="border border-rule bg-paper px-2 py-1 font-mono text-xs text-ink hover:border-ink cursor-pointer"
              >
                ←
              </button>
              <span className="font-mono text-[11px] text-ink-muted">
                {nodeIndex + 1}/{system.nodes.length}
              </span>
              <button
                type="button"
                onClick={() => stepNode(1)}
                aria-label="Nœud suivant"
                className="border border-rule bg-paper px-2 py-1 font-mono text-xs text-ink hover:border-ink cursor-pointer"
              >
                →
              </button>
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 780 350"
              className="w-full min-w-[560px] h-auto select-none"
              role="img"
              aria-label={`Diagramme d'architecture : ${system.title}`}
            >
              <defs>
                <marker
                  id="arrow-muted"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#8C867A" />
                </marker>
                <marker
                  id="arrow-accent"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#C8431A" />
                </marker>
              </defs>

              {/* Edges */}
              {system.edges.map((edge) => {
                const from = system.nodes.find((n) => n.id === edge.from);
                const to = system.nodes.find((n) => n.id === edge.to);
                if (!from || !to) return null;

                const isHighlighted =
                  from.id === activeNode.id || to.id === activeNode.id;
                const d = buildEdgePath(from, to);

                return (
                  <g key={edge.id}>
                    <path
                      d={d}
                      fill="none"
                      stroke={isHighlighted ? '#C8431A' : '#B8B1A3'}
                      strokeWidth={isHighlighted ? 2 : 1.5}
                      strokeDasharray={isHighlighted ? '6 6' : undefined}
                      className={isHighlighted ? 'animate-dash-flow' : undefined}
                      markerEnd={
                        isHighlighted ? 'url(#arrow-accent)' : 'url(#arrow-muted)'
                      }
                    />
                    {edge.label && (
                      <text
                        x={(from.x + to.x) / 2}
                        y={
                          Math.abs(to.y - from.y) > 40
                            ? (from.y + to.y) / 2
                            : from.y - 10
                        }
                        textAnchor="middle"
                        className="fill-[#555A64] font-mono text-[10px]"
                      >
                        {edge.label}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {system.nodes.map((node) => {
                const isSelected = node.id === activeNode.id;
                const x = node.x - NODE_WIDTH / 2;
                const y = node.y - NODE_HEIGHT / 2;

                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    aria-label={`${node.code} ${node.label}`}
                    onClick={() => setSelectedNodeId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedNodeId(node.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    {isSelected && (
                      <rect
                        x={x - 4}
                        y={y - 4}
                        width={NODE_WIDTH + 8}
                        height={NODE_HEIGHT + 8}
                        fill="none"
                        stroke="#C8431A"
                        strokeWidth={1}
                        strokeDasharray="3 3"
                      />
                    )}
                    <rect
                      x={x}
                      y={y}
                      width={NODE_WIDTH}
                      height={NODE_HEIGHT}
                      fill={isSelected ? '#121417' : '#FAF9F5'}
                      stroke={isSelected ? '#121417' : '#8C867A'}
                      strokeWidth={1.25}
                    />
                    <text
                      x={x + 10}
                      y={y + 18}
                      fill={isSelected ? '#C8431A' : '#555A64'}
                      className="font-mono text-[10px] font-semibold"
                    >
                      {node.code}
                    </text>
                    <text
                      x={x + 10}
                      y={y + 36}
                      fill={isSelected ? '#FAF9F5' : '#121417'}
                      className="font-sans text-[12px] font-semibold"
                    >
                      {node.label}
                    </text>
                    <text
                      x={x + 10}
                      y={y + 52}
                      fill={isSelected ? '#D6D0C4' : '#555A64'}
                      className="font-mono text-[10px]"
                    >
                      {node.subtitle}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <p className="mt-3 text-xs text-ink-muted leading-relaxed">
            {system.summary}
          </p>
        </div>

        {/* Right: Technical Node Inspector */}
        <aside className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-3 border-b border-rule pb-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-accent">
                  Inspecteur // {activeNode.code}
                </div>
                <h3 className="mt-1 font-serif text-2xl text-ink">
                  {activeNode.label}
                </h3>
              </div>
              <span className="border border-rule bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                {activeNode.subtitle}
              </span>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Rôle dans le pipeline
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">
                {activeNode.role}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 border-y border-rule py-3.5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  Cadence :{' '}
                </span>
                <span className="font-mono text-xs text-ink">{activeNode.cadence}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeNode.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-rule bg-paper px-2 py-0.5 font-mono text-[11px] text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Fiabilité &amp; reprises sur erreur
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {activeNode.reliability}
              </p>
            </div>

            <div className="border-l-2 border-accent bg-accent-soft/45 px-3.5 py-3">
              <div className="font-mono text-[10px] uppercase tracking-widest text-accent">
                Arbitrage d’architecture — Pourquoi ce choix ?
              </div>
              <p className="mt-1 text-xs leading-relaxed text-ink">
                {activeNode.tradeoff}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
