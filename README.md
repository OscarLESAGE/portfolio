# Oscar Lesage — Portfolio Data Engineering

Portfolio technique conçu sur le principe **Engineering-First** : pas de template générique, mais des schémas d'architecture inspectables, des études de cas structurées en **ADR (Architecture Decision Records)** et un aperçu interactif du moteur de comparaison **League of Data**.

## Ce que contient ce dépôt

- **Explorateur interactif d'architecture** (`src/components/PipelineExplorer.tsx`) : diagrammes SVG cliquables pour le pipeline de collecte Prebid d'IDM Group (100M+ événements/jour) et l'architecture MVP de League of Data, avec compromis techniques par nœud.
- **Comparateur de profils League of Data** (`src/components/LeagueComparator.tsx`) : radar SVG 6 axes, calcul déterministe de similarité (`src/lib/playerSimilarity.ts`) couvert par tests unitaires Vitest, et inspection du modèle SQL / `dbt`.
- **Études de cas ADR** (`src/pages/ProjectDetailPage.tsx`) : IDM Group (dont retour honnête sur un POC ML stoppé faute de corrélation), League of Data et Vibora.
- **Inventaire Stack & Workflow IA** (`src/pages/StackPage.tsx`) : séparation claire entre production 5 ans, projets récents et workflow de développement assisté par IA (`Claude Code`, `Antigravity`, `Gemini`, `Codex`).

## Stack technique

- **React 19** + **TypeScript strict** (`strict`, `noUncheckedIndexedAccess`, `noUnusedLocals`)
- **Vite 6** + **Tailwind CSS v4**
- **Vitest** pour les tests unitaires
- **GitHub Actions** (`.github/workflows/ci.yml`) pour vérifier `typecheck`, `test` et `build` à chaque push/PR

## Commandes locales

```bash
npm install
npm run dev        # Serveur de développement Vite
npm run typecheck  # Vérification TypeScript stricte
npm run test       # Suite de tests Vitest
npm run build      # Build de production (dist/)
```

## Déploiement

Le projet inclut `public/_redirects` (Cloudflare Pages / Netlify) et `vercel.json` (Vercel) pour gérer le routing SPA.
Il suffit de connecter le dépôt GitHub à Cloudflare Pages ou Vercel avec la commande de build `npm run build` et le dossier de sortie `dist`.
