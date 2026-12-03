export interface AdrSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  tag: string;
  title: string;
  period: string;
  contextLine: string;
  headlineMetric: string;
  stack: string[];
  summary: string;
  sections: AdrSection[];
  callout?: {
    label: string;
    title: string;
    text: string;
  };
  links?: {
    label: string;
    href: string;
    external?: boolean;
  }[];
}

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    slug: 'idm-prebid',
    index: '01',
    tag: 'PRODUCTION · 5 ANS',
    title: 'Infrastructure Data & Collecte Prebid (IDM Group)',
    period: 'Fév. 2021 – Mai 2026',
    contextLine: 'Stage de fin d’études puis CDI · Gestion autonome du pôle Data',
    headlineMetric: '100M+ événements/jour · ~36 k€/an économisés',
    stack: [
      'Python',
      'Apache Airflow',
      'ElasticSearch',
      'Kibana',
      'AWS S3 / EC2',
      'Docker',
      'Kubernetes',
      'Terraform',
      'GitLab CI',
      'TensorFlow',
      'Nginx',
      'Webpack',
    ],
    summary:
      'Conception et exploitation de bout en bout d’une plateforme de collecte d’enchères publicitaires Prebid (header bidding), de l’ingestion front JS jusqu’aux dashboards Kibana et à l’alerting ML quotidien.',
    sections: [
      {
        heading: 'Contexte & Problème',
        body: 'L’entreprise dépendait d’un outil externe payant (~3 000 €/mois) pour suivre les performances de son inventaire publicitaire Prebid. L’objectif était de reprendre la maîtrise complète des données d’enchères, de fiabiliser la visibilité pour les équipes AdOps/direction et de réduire les coûts récurrents.',
      },
      {
        heading: 'Architecture & Décisions techniques (ADR)',
        body: 'Plutôt que d’empiler des composants temps réel complexes et coûteux à opérer seul, l’architecture a privilégié le découplage simple, la rejouabilité et la maîtrise des coûts :',
        bullets: [
          'Collecte front & tampon horaire : script JS publicitaire envoyant les événements vers un serveur Nginx qui écrit des fichiers de logs temporaires sauvegardés toutes les heures.',
          'Stockage & compute AWS : archivage brut sur Amazon S3 et exécution sur EC2 / Kubernetes.',
          'Orchestration multi-cadence : 5 DAGs Apache Airflow exécutant des scripts Python toutes les 20 minutes, toutes les heures et quotidiennement selon les programmes.',
          'Analytique & restitution : indexation de plusieurs milliards de documents dans ElasticSearch et dashboards Kibana utilisés par ~20 personnes (AdOps, direction, clients).',
          'Industrialisation & encadrement : déploiements via Docker, Kubernetes, Terraform et GitLab CI (avec appui DevOps), plus encadrement ponctuel et code reviews d’alternants.',
        ],
      },
      {
        heading: 'Détection d’anomalies & Refonte SDK JS',
        body: 'En complément du pipeline principal, deux chantiers structurants ont sécurisé l’exploitation et la collecte :',
        bullets: [
          'Alerting anomalies (Python + TensorFlow) : surveillance automatisée quotidienne des revenus, impressions et requêtes publicitaires avec envoi d’un bilan chaque matin dans un channel Slack AdOps — toujours actif en production.',
          'Refonte du package publicitaire JS : migration d’un code monolithique dupliqué (1 fichier par site) vers une architecture modulaire Webpack pilotée par un fichier de configuration par projet, déployée chez ~10 clients.',
        ],
      },
      {
        heading: 'Résultats mesurables',
        body: 'La plateforme a remplacé durablement le prestataire externe tout en offrant plus de granularité aux équipes internes.',
        bullets: [
          '~36 000 €/an économisés (~3 000 €/mois de licence supprimés).',
          'Plusieurs centaines de millions d’événements traités par jour, plusieurs milliards de documents indexés.',
          'Système de détection d’anomalies toujours en production après mon départ.',
        ],
      },
    ],
    callout: {
      label: 'HONNÊTETÉ D’INGÉNIERIE // POC STOPPÉ',
      title: 'Recommandation de contenu ML — Pourquoi ne pas avoir poussé en prod',
      text: 'J’ai également prototypé et testé sur trafic réel un algorithme de recommandation de contenu (Machine Learning) sur les sites de dictionnaires de l’entreprise. Les mesures en conditions réelles ont montré une très faible corrélation entre les profils utilisateurs et leur navigation sur ces sites : nous avons donc choisi de ne pas industrialiser ce POC plutôt que de maintenir un modèle sans ROI.',
    },
  },
  {
    slug: 'league-of-data',
    index: '02',
    tag: 'DATA ENGINEERING · MVP EN COURS',
    title: 'League of Data — Pipelines & Scouting Analytique LoL',
    period: '2026 – Janv. 2027',
    contextLine: 'Projet vitrine Data Engineering · Collecte API, Airflow, SQL & dbt',
    headlineMetric: 'Profils comparables par rôle, ligue, patch & période',
    stack: ['Python', 'Apache Airflow', 'SQL', 'dbt', 'PostgreSQL', 'Docker', 'TypeScript'],
    summary:
      'Plateforme qui transforme des données brutes de matchs League of Legends en profils joueurs comparables par rôle, ligue, patch et période pour aider scouts, coachs et analystes à identifier forces, faiblesses, similarités et trajectoires.',
    sections: [
      {
        heading: 'Pourquoi ce projet',
        body: 'Chez IDM Group, toute l’analytique reposait sur ElasticSearch/Kibana sans entrepôt SQL ni dbt. League of Data comble volontairement cet angle mort en démontrant une chaîne Data Engineering moderne complète : ingestion API résiliente, modélisation relationnelle/analytique, tests qualité et restitution interprétable.',
      },
      {
        heading: 'Architecture cible du MVP',
        body: 'Le périmètre est volontairement borné (ligues et patches ciblés) pour privilégier la propreté du code, la testabilité et la reproductibilité :',
        bullets: [
          'Collecte Python incrémentale : respect des rate-limits, retries exponentiels et suivi des matchs déjà ingérés pour garantir l’idempotence.',
          'Séparation couche brute / couche analytique : archivage des payloads bruts avant transformation SQL.',
          'Orchestration Apache Airflow sous Docker Compose pour enchaîner ingestion, transformations et contrôles qualité.',
          'Modèles dbt (staging → marts) calculant les métriques normalisées et percentiles par rôle, ligue, patch et fenêtre temporelle, avec tests not_null, unique et fraîcheur.',
        ],
      },
      {
        heading: 'Modèle de similarité interprétable',
        body: 'Plutôt qu’un score opaque, chaque joueur est projeté sur des percentiles relatifs à son rôle et à son patch (CS/min, vision, part des dégâts, impact early, survivabilité, participation aux éliminations). Une démo interactive de ce moteur est directement testable sur la page d’accueil.',
      },
    ],
  },
  {
    slug: 'vibora',
    index: '03',
    tag: 'PRODUIT MOBILE · MVP 80 %',
    title: 'Vibora — Réseau social mobile pour joueurs de padel',
    period: '2026 · Sortie stores visée avant fév. 2027',
    contextLine: 'Conception produit & développement solo full-stack mobile',
    headlineMetric: 'React Native · Expo · Supabase (PostgreSQL / Temps réel)',
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'Auth / RLS'],
    summary:
      'Application mobile complète permettant aux joueurs de padel de trouver des partenaires, organiser des parties et suivre leur activité sociale, développée en solo jusqu’à la publication App Store et Google Play.',
    sections: [
      {
        heading: 'Problème & Approche technique',
        body: 'Livrer une application mobile sociale complète seul implique de limiter la surface d’infrastructure à maintenir tout en garantissant sécurité des données, fluidité mobile et conformité aux règles strictes des stores.',
      },
      {
        heading: 'Choix d’architecture',
        body: 'Stack pragmatique orientée vélocité sans sacrifier la structure relationnelle :',
        bullets: [
          'Client mobile cross-platform avec React Native et Expo (builds iOS et Android unifiés).',
          'Backend managé sur Supabase reposant sur PostgreSQL, authentification utilisateur, politiques Row Level Security (RLS) et API temps réel.',
          'Préparation publication stores : gestion de la suppression de compte (exigence Apple), politique de confidentialité et phases de tests fermés.',
        ],
      },
      {
        heading: 'Ce que cela apporte à mon profil Data Engineer',
        body: 'Vibora prouve ma pratique concrète de PostgreSQL (modélisation relationnelle, requêtes, sécurité RLS) et ma capacité à cadrer un MVP, arbitrer un périmètre et livrer un produit complet en autonomie.',
      },
    ],
  },
];

export interface SideProject {
  name: string;
  url?: string;
  description: string;
  metric: string;
}

export const SIDE_PROJECTS: SideProject[] = [
  {
    name: 'music-masters.io',
    url: 'https://music-masters.io',
    description: 'Jeu web de cartes à collectionner conçu, développé et mis en production.',
    metric: '~60 utilisateurs',
  },
];
