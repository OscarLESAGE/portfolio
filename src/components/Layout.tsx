import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      'px-2.5 py-1 text-xs font-mono uppercase tracking-wider transition-colors',
      isActive
        ? 'text-ink bg-surface border border-rule'
        : 'text-ink-muted hover:text-ink border border-transparent',
    ].join(' ');

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <header className="sticky top-0 z-30 border-b border-rule bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="font-mono text-sm font-semibold tracking-tight text-ink hover:text-accent transition-colors"
            >
              OSCAR LESAGE
            </Link>
            <span className="hidden sm:inline-block h-3.5 w-px bg-rule" aria-hidden="true" />
            <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              Data Engineer · IDF
            </span>
          </div>

          <nav aria-label="Navigation principale" className="flex items-center gap-1 sm:gap-2">
            <NavLink to="/" end className={navLinkClass}>
              Accueil
            </NavLink>
            <NavLink to="/projets/idm-prebid" className={navLinkClass}>
              Projets
            </NavLink>
            <NavLink to="/stack" className={navLinkClass}>
              Stack &amp; IA
            </NavLink>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 border border-live/30 bg-live-soft px-2.5 py-1 font-mono text-[11px] text-live">
              <span className="h-1.5 w-1.5 rounded-full bg-live" aria-hidden="true" />
              Dispo Fév. 2027
            </span>
            <a
              href="https://github.com/OscarLESAGE/"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs text-ink-muted hover:text-ink underline decoration-rule underline-offset-4"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/oscar-lesage-85a8a319b/"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs text-ink-muted hover:text-ink underline decoration-rule underline-offset-4"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-rule bg-surface/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-wider text-ink">
              Oscar Lesage — Data Engineer Freelance &amp; Architectures Data
            </p>
            <p className="font-mono text-[11px] text-ink-muted">
              Île-de-France (hybride / remote) · Domaine cible : oscarlesage.dev
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
            <a
              href="mailto:lesageoscar@gmail.com"
              className="text-ink hover:text-accent underline decoration-rule underline-offset-4"
            >
              lesageoscar@gmail.com
            </a>
            <a
              href="https://github.com/OscarLESAGE/"
              target="_blank"
              rel="noreferrer"
              className="text-ink-muted hover:text-ink"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/oscar-lesage-85a8a319b/"
              target="_blank"
              rel="noreferrer"
              className="text-ink-muted hover:text-ink"
            >
              LinkedIn
            </a>
            <span className="text-[11px] text-ink-muted">
              Vite · React · TS strict · CI
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
