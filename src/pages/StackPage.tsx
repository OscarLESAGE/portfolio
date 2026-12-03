import { Link } from 'react-router-dom';

interface SkillGroup {
  category: string;
  items: string[];
  note: string;
}

const PRODUCTION_STACK: SkillGroup[] = [
  {
    category: 'Collecte, Orchestration & Analytique',
    items: ['Python', 'Apache Airflow (5 DAGs)', 'ElasticSearch', 'Kibana', 'Pandas', 'Nginx'],
    note: 'Opéré 5 ans en autonomie chez IDM Group (centaines de millions d’événements/jour).',
  },
  {
    category: 'Cloud, Conteneurs & CI/CD',
    items: ['AWS (S3, EC2)', 'Docker', 'Kubernetes', 'Terraform', 'GitLab CI', 'Jenkins', 'Git'],
    note: 'Infrastructure Data industrialisée en collaboration avec le DevOps.',
  },
  {
    category: 'ML & Développement Web',
    items: ['TensorFlow', 'Scikit-learn', 'JavaScript', 'Webpack'],
    note: 'Détection d’anomalies toujours en production + SDK publicitaire déployé chez ~10 clients.',
  },
];

const RECENT_STACK: SkillGroup[] = [
  {
    category: 'Modern Data Stack (League of Data)',
    items: ['SQL analytique', 'dbt (modèles & tests)', 'PostgreSQL', 'Parquet'],
    note: 'Déployé sur League of Data pour compléter l’expérience historique ElasticSearch.',
  },
  {
    category: 'Produit Mobile & Web (Vibora & Portfolio)',
    items: ['TypeScript', 'React', 'React Native', 'Expo', 'Supabase (PostgreSQL / RLS)', 'Vite'],
    note: 'Livraison complète d’applications en solo bout en bout.',
  },
];

const AI_WORKFLOW_PRINCIPLES = [
  {
    title: 'Outils utilisés au quotidien',
    detail: 'Claude Code, Antigravity, Gemini et Codex — exclusivement intégrés à mon workflow de développement.',
  },
  {
    title: 'Accélération ciblée, pas pilotage automatique',
    detail: 'Prototypage rapide, écriture de tests unitaires, refactoring et revue de cas limites.',
  },
  {
    title: 'Responsabilité d’ingénierie conservée',
    detail: 'Validation systématique de l’architecture, du typage strict, des performances, de la sécurité et de la maintenabilité.',
  },
];

export function StackPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14 space-y-12 animate-fade-up">
      <header className="space-y-3 border-b border-rule pb-6">
        <div className="font-mono text-xs uppercase tracking-widest text-accent">
          Inventaire technique honnête
        </div>
        <h1 className="font-serif text-4xl text-ink sm:text-5xl">
          Stack maîtrisée en production, projets récents &amp; workflow IA
        </h1>
        <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-ink-muted">
          Pas de barres de pourcentage arbitraires : je distingue clairement ce que j’ai opéré
          pendant 5 ans en production de ce que je développe sur mes projets personnels récents.
        </p>
      </header>

      {/* Tier 1: Production */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl text-ink">
            1. Opéré en production (5 ans — IDM Group)
          </h2>
          <span className="border border-live/30 bg-live-soft px-2.5 py-0.5 font-mono text-[11px] text-live">
            Éprouvé en prod
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PRODUCTION_STACK.map((group) => (
            <div
              key={group.category}
              className="border border-rule bg-surface-elevated p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border border-rule bg-paper px-2 py-0.5 font-mono text-[11px] text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <p className="border-t border-rule pt-3 text-xs leading-relaxed text-ink-muted">
                {group.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tier 2: Recent Projects */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl text-ink">
            2. Projets personnels &amp; Modern Data Stack (2026)
          </h2>
          <span className="border border-rule bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
            Projets livrés / MVP
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {RECENT_STACK.map((group) => (
            <div
              key={group.category}
              className="border border-rule bg-surface-elevated p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border border-rule bg-paper px-2 py-0.5 font-mono text-[11px] text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <p className="border-t border-rule pt-3 text-xs leading-relaxed text-ink-muted">
                {group.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tier 3: AI Workflow */}
      <section className="border border-rule bg-surface/60 p-6 space-y-5">
        <div className="space-y-1">
          <div className="font-mono text-[11px] uppercase tracking-widest text-accent">
            3. Ingénierie augmentée par agents IA / LLM
          </div>
          <h2 className="font-serif text-2xl text-ink">
            Comment j’intègre les outils IA dans mon workflow de dev
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {AI_WORKFLOW_PRINCIPLES.map((item) => (
            <div key={item.title} className="border border-rule bg-paper p-4 space-y-2">
              <h3 className="font-mono text-xs font-semibold text-ink">{item.title}</h3>
              <p className="text-xs leading-relaxed text-ink-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6">
        <Link
          to="/"
          className="font-mono text-xs text-ink-muted hover:text-ink underline decoration-rule underline-offset-4"
        >
          ← Retour à l’accueil
        </Link>
        <Link
          to="/projets/idm-prebid"
          className="border border-ink bg-ink px-4 py-2 font-mono text-xs text-paper hover:bg-accent hover:border-accent transition-colors"
        >
          Voir l’étude de cas IDM Group →
        </Link>
      </div>
    </div>
  );
}
