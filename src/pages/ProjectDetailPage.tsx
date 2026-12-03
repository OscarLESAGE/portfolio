import { Link, useParams } from 'react-router-dom';
import { PROJECT_CASE_STUDIES } from '../data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const currentIndex = PROJECT_CASE_STUDIES.findIndex((item) => item.slug === slug);
  const project =
    currentIndex >= 0 ? PROJECT_CASE_STUDIES[currentIndex] : PROJECT_CASE_STUDIES[0];

  if (!project) {
    return null;
  }

  const nextProject =
    PROJECT_CASE_STUDIES[(Math.max(0, currentIndex) + 1) % PROJECT_CASE_STUDIES.length];

  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14 space-y-10 animate-fade-up">
      {/* Breadcrumb + Project Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
        <Link
          to="/"
          className="font-mono text-xs text-ink-muted hover:text-ink underline decoration-rule underline-offset-4"
        >
          ← Retour à l’accueil
        </Link>

        <div className="flex flex-wrap gap-1.5">
          {PROJECT_CASE_STUDIES.map((item) => {
            const active = item.slug === project.slug;
            return (
              <Link
                key={item.slug}
                to={`/projets/${item.slug}`}
                className={[
                  'px-2.5 py-1 font-mono text-[11px] border transition-colors',
                  active
                    ? 'border-ink bg-ink text-paper'
                    : 'border-rule bg-surface-elevated text-ink-muted hover:text-ink',
                ].join(' ')}
              >
                ADR-{item.index}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <span className="text-accent font-semibold">ADR-{project.index}</span>
          <span className="border border-rule bg-surface px-2 py-0.5 text-ink">
            {project.tag}
          </span>
          <span className="text-ink-muted">{project.period}</span>
        </div>

        <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
          {project.title}
        </h1>

        <p className="font-mono text-xs text-ink-muted">{project.contextLine}</p>

        <div className="border border-rule bg-surface-elevated p-5 space-y-4">
          <p className="text-base leading-relaxed text-ink">{project.summary}</p>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-3">
            <span className="font-mono text-xs font-semibold text-accent">
              {project.headlineMetric}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-rule bg-paper px-2 py-0.5 font-mono text-[11px] text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ADR Sections */}
      <div className="space-y-8">
        {project.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="font-serif text-2xl text-ink border-b border-rule pb-2">
              {section.heading}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
              {section.body}
            </p>
            {section.bullets && (
              <ul className="space-y-2.5 pt-1">
                {section.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Honest Engineering Callout (e.g. stopped POC) */}
      {project.callout && (
        <aside className="border-l-2 border-accent bg-accent-soft/50 p-5 space-y-1.5">
          <div className="font-mono text-[11px] uppercase tracking-widest text-accent">
            {project.callout.label}
          </div>
          <h3 className="font-serif text-xl text-ink">{project.callout.title}</h3>
          <p className="text-sm leading-relaxed text-ink">{project.callout.text}</p>
        </aside>
      )}

      {/* Footer navigation */}
      {nextProject && (
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6">
          <Link
            to="/#architecture"
            className="font-mono text-xs text-ink-muted hover:text-ink underline decoration-rule underline-offset-4"
          >
            Voir les schémas interactifs
          </Link>
          <Link
            to={`/projets/${nextProject.slug}`}
            className="border border-ink bg-ink px-4 py-2 font-mono text-xs text-paper hover:bg-accent hover:border-accent transition-colors"
          >
            ADR-{nextProject.index} suivant : {nextProject.title} →
          </Link>
        </div>
      )}
    </div>
  );
}
