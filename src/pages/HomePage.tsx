import { Link } from 'react-router-dom';
import { LeagueComparator } from '../components/LeagueComparator';
import { PipelineExplorer } from '../components/PipelineExplorer';
import { PROJECT_CASE_STUDIES, SIDE_PROJECTS } from '../data/projects';

export function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 space-y-20">
      {/* Hero + Telemetry Ledger */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start animate-fade-up">
        <div className="space-y-6 lg:col-span-7">
          <div className="inline-flex items-center gap-2 border border-rule bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
            <span>Data Engineer · 5 ans d’expérience</span>
            <span className="text-rule">|</span>
            <span>Île-de-France (Hybride / Remote)</span>
          </div>

          <h1 className="font-serif text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[54px]">
            Pipelines de collecte haute volumétrie &amp; systèmes data{' '}
            <span className="italic text-accent">fiables en production</span>.
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Diplômé de l’ESIEE Paris (Data Science &amp; IA), j’ai géré en autonomie le pôle Data
            d’IDM Group pendant 5 ans : ingestion Prebid à{' '}
            <strong className="font-medium text-ink">
              centaines de millions d’événements par jour
            </strong>
            , orchestration Airflow / Kubernetes sur AWS, détection d’anomalies TensorFlow et{' '}
            <strong className="font-medium text-ink">~36 k€/an économisés</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#architecture"
              className="border border-ink bg-ink px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-paper hover:bg-accent hover:border-accent transition-colors"
            >
              Explorer l’architecture ↓
            </a>
            <a
              href="mailto:lesageoscar@gmail.com"
              className="border border-rule bg-surface-elevated px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-ink hover:border-ink transition-colors"
            >
              Me contacter
            </a>
            <a
              href="https://github.com/OscarLESAGE/"
              target="_blank"
              rel="noreferrer"
              className="px-2 py-2 font-mono text-xs text-ink-muted hover:text-ink underline decoration-rule underline-offset-4"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/oscar-lesage-85a8a319b/"
              target="_blank"
              rel="noreferrer"
              className="px-2 py-2 font-mono text-xs text-ink-muted hover:text-ink underline decoration-rule underline-offset-4"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* Telemetry Ledger Card */}
        <aside className="border border-rule bg-surface-elevated lg:col-span-5">
          <div className="flex items-center justify-between border-b border-rule bg-surface/70 px-5 py-3">
            <span className="font-mono text-[11px] uppercase tracking-widest text-ink">
              Fiche signalétique // Telemetry
            </span>
            <span className="font-mono text-[11px] text-live">● Dispo Fév. 2027</span>
          </div>

          <dl className="divide-y divide-rule">
            <div className="grid grid-cols-12 gap-2 px-5 py-3.5">
              <dt className="col-span-5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Positionnement
              </dt>
              <dd className="col-span-7 font-mono text-xs text-ink">
                Freelance Data Engineer (550–600 €/j) · ouvert CDI sélectif IDF
              </dd>
            </div>
            <div className="grid grid-cols-12 gap-2 px-5 py-3.5">
              <dt className="col-span-5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Volumétrie opérée
              </dt>
              <dd className="col-span-7 font-mono text-xs text-ink">
                100M+ événements/jour · milliards de docs ElasticSearch
              </dd>
            </div>
            <div className="grid grid-cols-12 gap-2 px-5 py-3.5">
              <dt className="col-span-5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                ROI prouvé
              </dt>
              <dd className="col-span-7 font-mono text-xs text-ink">
                ~36 k€/an économisés (remplacement SaaS) · alerting Slack toujours en prod
              </dd>
            </div>
            <div className="grid grid-cols-12 gap-2 px-5 py-3.5">
              <dt className="col-span-5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Stack cœur
              </dt>
              <dd className="col-span-7 font-mono text-xs text-ink">
                Python, Airflow, AWS (S3, EC2), Docker, K8s, Terraform, GitLab CI, SQL/dbt
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      {/* Section 01: Interactive Architecture Explorer */}
      <section id="architecture" className="space-y-6 scroll-mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-3">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-accent">
              01 // Architecture interactive
            </div>
            <h2 className="mt-1 font-serif text-3xl text-ink">
              Inspecteur de pipelines &amp; choix techniques
            </h2>
          </div>
          <p className="font-mono text-xs text-ink-muted">
            2 architectures détaillées · nœuds cliquables
          </p>
        </div>

        <PipelineExplorer />
      </section>

      {/* Section 02: ADR Case Studies Index */}
      <section id="projets" className="space-y-6 scroll-mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-3">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-accent">
              02 // Études de cas (ADR)
            </div>
            <h2 className="mt-1 font-serif text-3xl text-ink">
              Problèmes réels, arbitrages &amp; mises en production
            </h2>
          </div>
          <Link
            to="/stack"
            className="font-mono text-xs text-ink-muted hover:text-ink underline decoration-rule underline-offset-4"
          >
            Voir l’inventaire complet de ma stack →
          </Link>
        </div>

        <div className="divide-y divide-rule border border-rule bg-surface-elevated">
          {PROJECT_CASE_STUDIES.map((project) => (
            <article
              key={project.slug}
              className="grid grid-cols-1 gap-5 p-6 transition-colors hover:bg-surface/40 lg:grid-cols-12 lg:items-center"
            >
              <div className="space-y-2 lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                  <span className="text-accent font-semibold">ADR-{project.index}</span>
                  <span className="border border-rule bg-paper px-2 py-0.5 text-ink-muted">
                    {project.tag}
                  </span>
                  <span className="text-ink-muted">{project.period}</span>
                </div>

                <h3 className="font-serif text-2xl text-ink">
                  <Link
                    to={`/projets/${project.slug}`}
                    className="hover:text-accent transition-colors"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="text-sm leading-relaxed text-ink-muted">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.stack.slice(0, 7).map((item) => (
                    <span
                      key={item}
                      className="border border-rule bg-paper px-2 py-0.5 font-mono text-[11px] text-ink"
                    >
                      {item}
                    </span>
                  ))}
                  {project.stack.length > 7 && (
                    <span className="px-1.5 py-0.5 font-mono text-[11px] text-ink-muted">
                      +{project.stack.length - 7}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-rule pt-4 lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Repère clé
                  </div>
                  <div className="mt-1 font-mono text-xs font-semibold text-ink">
                    {project.headlineMetric}
                  </div>
                </div>

                <Link
                  to={`/projets/${project.slug}`}
                  className="inline-flex w-fit items-center gap-2 border border-ink px-3.5 py-2 font-mono text-xs text-ink hover:bg-ink hover:text-paper transition-colors"
                >
                  Lire l’ADR complet →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Compact Side Project strip */}
        {SIDE_PROJECTS.map((side) => (
          <div
            key={side.name}
            className="flex flex-wrap items-center justify-between gap-3 border border-rule bg-surface/50 px-5 py-3.5 font-mono text-xs"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-ink-muted">Projet livré :</span>
              <strong className="text-ink">{side.name}</strong>
              <span className="text-ink-muted">— {side.description}</span>
            </div>
            <span className="border border-rule bg-paper px-2.5 py-0.5 text-ink">
              {side.metric}
            </span>
          </div>
        ))}
      </section>

      {/* Section 03: League of Data Interactive Comparator */}
      <section id="league-demo" className="space-y-6 scroll-mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-3">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-accent">
              03 // Aperçu données — League of Data
            </div>
            <h2 className="mt-1 font-serif text-3xl text-ink">
              Comparateur de profils joueurs &amp; modèle SQL / dbt
            </h2>
          </div>
          <Link
            to="/projets/league-of-data"
            className="font-mono text-xs text-ink-muted hover:text-ink underline decoration-rule underline-offset-4"
          >
            Voir l’étude de cas League of Data →
          </Link>
        </div>

        <LeagueComparator />
      </section>

      {/* Section 04: Availability & Contact */}
      <section className="border border-ink bg-ink p-7 text-paper sm:p-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-2 lg:col-span-8">
            <div className="font-mono text-[11px] uppercase tracking-widest text-accent">
              Disponible à partir de février 2027
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl">
              Besoin de fiabiliser un pipeline ou d’industrialiser votre collecte Data ?
            </h2>
            <p className="max-w-2xl text-sm text-paper/80 leading-relaxed">
              Missions Freelance Data Engineer en Île-de-France (hybride) ou remote (550–600 €/j),
              ou opportunités CDI sélectives (≥ 60 k€, ≥ 2j télétravail/semaine).
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <a
              href="mailto:lesageoscar@gmail.com"
              className="border border-accent bg-accent px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-paper hover:bg-paper hover:text-ink hover:border-paper transition-colors"
            >
              lesageoscar@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/oscar-lesage-85a8a319b/"
              target="_blank"
              rel="noreferrer"
              className="border border-paper/30 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-paper hover:border-paper transition-colors"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
