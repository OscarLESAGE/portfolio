export type PipelineId = 'idm-prebid' | 'league-of-data';

export interface PipelineNode {
  id: string;
  code: string;
  label: string;
  subtitle: string;
  /** Center X in SVG viewBox (0..780) */
  x: number;
  /** Center Y in SVG viewBox (0..360) */
  y: number;
  role: string;
  cadence: string;
  stack: string[];
  reliability: string;
  tradeoff: string;
}

export interface PipelineEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
}

export interface TelemetryMetric {
  label: string;
  value: string;
}

export interface PipelineSystem {
  id: PipelineId;
  tabLabel: string;
  title: string;
  status: string;
  isLive: boolean;
  summary: string;
  telemetry: TelemetryMetric[];
  nodes: PipelineNode[];
  edges: PipelineEdge[];
}

export const PIPELINE_SYSTEMS: PipelineSystem[] = [
  {
    id: 'idm-prebid',
    tabLabel: 'SYS-01 // IDM PREBID (PROD)',
    title: 'Pipeline de collecte publicitaire Prebid — IDM Group',
    status: 'Production · 2021–2026',
    isLive: true,
    summary:
      'Architecture conçue et exploitée de bout en bout pour remplacer un outil SaaS externe (~36 k€/an économisés), de la collecte navigateur jusqu’à l’alerting quotidien AdOps.',
    telemetry: [
      { label: 'Volumétrie', value: '100M+ événements / jour' },
      { label: 'Cadences DAGs', value: '20 min · 1 h · 24 h' },
      { label: 'Impact financier', value: '~36 k€/an économisés' },
      { label: 'Utilisateurs & Alerting', value: '~20 pers. · Slack quotidien' },
    ],
    nodes: [
      {
        id: 'js-nginx',
        code: 'N-01',
        label: 'Collecte JS & Nginx',
        subtitle: 'Logs tampons horaires',
        x: 115,
        y: 110,
        role: 'Réception des événements d’enchères Prebid (header bidding) émis par les scripts JS sur les sites éditeurs via un serveur Nginx, avec écriture de fichiers de logs temporaires sauvegardés toutes les heures.',
        cadence: 'Continu côté client · rotation horaire sur Nginx',
        stack: ['JavaScript', 'Webpack', 'Nginx'],
        reliability:
          'Découplage immédiat entre le trafic publicitaire entrant et le traitement analytique : si un worker Python ralentit, Nginx continue d’absorber sans perte d’événements.',
        tradeoff:
          'Écrire des logs Nginx rotatifs puis archiver sur S3 coûte une fraction du prix d’un bus Kafka managé tout en restant trivial à rejouer en cas d’incident.',
      },
      {
        id: 'aws-s3',
        code: 'N-02',
        label: 'AWS S3 & EC2',
        subtitle: 'Stockage brut & compute',
        x: 315,
        y: 110,
        role: 'Centralisation des fichiers de logs horaires sur Amazon S3 et exécution de la couche de collecte et de traitement sur infrastructure AWS (EC2 / Kubernetes).',
        cadence: 'Synchronisation horaire',
        stack: ['AWS S3', 'AWS EC2', 'Docker'],
        reliability:
          'La conservation des fichiers bruts sur S3 permet de rejouer proprement une plage horaire complète après correction d’un parser sans dépendre de la source client.',
        tradeoff:
          'S3 sert de source de vérité immuable à faible coût, là où pousser directement du front vers ElasticSearch exposerait le cluster aux pics de charge.',
      },
      {
        id: 'airflow',
        code: 'N-03',
        label: 'Apache Airflow',
        subtitle: '5 DAGs · Python',
        x: 515,
        y: 110,
        role: 'Orchestration de 5 DAGs Python qui lisent les fichiers de logs, nettoient, normalisent et enrichissent les métriques d’enchères avant indexation.',
        cadence: 'Multi-fréquence : 20 min, 1 h et 24 h',
        stack: ['Apache Airflow', 'Python', 'Kubernetes', 'Terraform', 'GitLab CI'],
        reliability:
          'Retries configurés par tâche, logs centralisés et séparation des cadences (20 min pour le pilotage réactif, 1 h et 24 h pour les agrégats lourds). Déploiement industrialisé avec Terraform et GitLab CI.',
        tradeoff:
          '5 DAGs bien découpés et lisibles sont bien plus simples à maintenir seul en production qu’une usine de microservices difficiles à déboguer.',
      },
      {
        id: 'elasticsearch',
        code: 'N-04',
        label: 'ElasticSearch',
        subtitle: 'Milliards de docs',
        x: 675,
        y: 110,
        role: 'Stockage et indexation analytique de plusieurs milliards de documents publicitaires (impressions, requêtes, enchères gagnantes, revenus).',
        cadence: 'Indexation par lots (20 min / 1 h / 24 h)',
        stack: ['ElasticSearch', 'Index lifecycle'],
        reliability:
          'Structuration des index et des mappings pensée pour absorber des centaines de millions d’événements quotidiens tout en gardant des agrégations rapides.',
        tradeoff:
          'ElasticSearch couvrait à la fois l’exploration ad-hoc rapide et la restitution Kibana sans multiplier les moteurs (pas d’entrepôt SQL dédié chez IDM).',
      },
      {
        id: 'kibana',
        code: 'N-05',
        label: 'Dashboards Kibana',
        subtitle: '~20 utilisateurs',
        x: 415,
        y: 265,
        role: 'Mise à disposition de tableaux de bord de pilotage de l’inventaire publicitaire pour l’équipe AdOps, la direction et certains clients.',
        cadence: 'Mise à jour calée sur les DAGs (20 min / 1 h)',
        stack: ['Kibana', 'AdOps Analytics'],
        reliability:
          'Remplacement complet d’une solution externe facturée ~3 000 €/mois (~36 k€/an économisés), avec des vues adaptées aux besoins métier internes.',
        tradeoff:
          'Exploiter Kibana nativement au-dessus d’ElasticSearch a permis de livrer rapidement de la valeur métier sans coût de licence BI supplémentaire.',
      },
      {
        id: 'anomaly-slack',
        code: 'N-06',
        label: 'Anomalies & Slack',
        subtitle: 'Toujours en prod',
        x: 655,
        y: 265,
        role: 'Pipeline de surveillance automatisée quotidienne (Python + TensorFlow) analysant revenus, impressions et requêtes publicitaires pour envoyer un bilan d’alertes chaque matin sur Slack.',
        cadence: 'Exécution quotidienne matinale',
        stack: ['Python', 'TensorFlow', 'Slack Webhook'],
        reliability:
          'Système conçu pour être autonome et sans bruit inutile — il continue de tourner en production aujourd’hui pour alerter l’équipe AdOps.',
        tradeoff:
          'Un alerting matinal ciblé sur Slack est réellement lu et exploité par les AdOps, contrairement à du streaming pseudo-temps-réel générateur de faux positifs.',
      },
    ],
    edges: [
      { id: 'e1', from: 'js-nginx', to: 'aws-s3', label: 'logs / 1h' },
      { id: 'e2', from: 'aws-s3', to: 'airflow', label: 'batch' },
      { id: 'e3', from: 'airflow', to: 'elasticsearch', label: 'index' },
      { id: 'e4', from: 'elasticsearch', to: 'kibana', label: 'dashboards' },
      { id: 'e5', from: 'elasticsearch', to: 'anomaly-slack', label: 'daily ML' },
    ],
  },
  {
    id: 'league-of-data',
    tabLabel: 'SYS-02 // LEAGUE OF DATA (MVP)',
    title: 'Pipeline analytique League of Legends — League of Data',
    status: 'Architecture MVP · Vitrine SQL / dbt',
    isLive: false,
    summary:
      'Pipeline orienté Modern Data Stack transformant les données brutes de matchs en profils joueurs comparables par rôle, ligue, patch et période, avec tests qualité dbt.',
    telemetry: [
      { label: 'Collecte', value: 'API Python incrémentale' },
      { label: 'Orchestration', value: 'Airflow (Docker Compose)' },
      { label: 'Modélisation & Qualité', value: 'SQL + dbt + tests' },
      { label: 'Restitution', value: 'Profils & Similarités' },
    ],
    nodes: [
      {
        id: 'riot-api',
        code: 'L-01',
        label: 'Collecte API Python',
        subtitle: 'Rate-limit & retries',
        x: 105,
        y: 185,
        role: 'Extraction incrémentale des historiques de matchs et timelines via API Python avec respect strict des fenêtres de rate-limit et reprise sur erreur.',
        cadence: 'Incrémental par fenêtre de patch / ligue',
        stack: ['Python', 'HTTPX / Retries', 'Rate Limiter'],
        reliability:
          'Checkpoint des matchs déjà ingérés pour garantir l’idempotence : relancer un batch ne duplique aucun événement et ne gaspille aucun quota API.',
        tradeoff:
          'Périmètre volontairement borné à des ligues et patches récents afin de livrer un pipeline complet, propre et testable rapidement.',
      },
      {
        id: 'raw-layer',
        code: 'L-02',
        label: 'Couche Brute',
        subtitle: 'Parquet / JSON',
        x: 265,
        y: 185,
        role: 'Archivage des payloads bruts de matchs avant transformation pour conserver l’historique exact et permettre le recalcul des métriques.',
        cadence: 'À chaque run d’extraction',
        stack: ['Parquet', 'PostgreSQL / S3'],
        reliability:
          'Séparation nette entre ingestion brute et transformation analytique : une évolution de formule métier ne nécessite jamais de re-requêter l’API.',
        tradeoff:
          'Stocker en couche brute immuable évite le couplage fragile entre schéma API externe et vues consommées par le front.',
      },
      {
        id: 'airflow-lod',
        code: 'L-03',
        label: 'Airflow + Docker',
        subtitle: 'Orchestration locale/cloud',
        x: 425,
        y: 185,
        role: 'Ordonnancement reproductible des tâches d’extraction, chargement SQL, exécution des modèles dbt et vérification des tests qualité.',
        cadence: 'Planifié + déclenchement par patch',
        stack: ['Apache Airflow', 'Docker Compose', 'CI/CD'],
        reliability:
          'Blocage de la publication des marts si un test qualité dbt échoue en amont, empêchant la diffusion de métriques incohérentes.',
        tradeoff:
          'Réutilisation d’Airflow (maîtrisé 5 ans en prod) couplé à un setup Docker Compose reproductible en une commande.',
      },
      {
        id: 'dbt-sql',
        code: 'L-04',
        label: 'Modélisation SQL & dbt',
        subtitle: 'Staging → Marts + Tests',
        x: 585,
        y: 185,
        role: 'Transformation SQL structurée en couches staging et marts : calcul des métriques normalisées et percentiles par rôle, ligue, patch et période.',
        cadence: 'À chaque chargement validé',
        stack: ['SQL', 'dbt', 'PostgreSQL'],
        reliability:
          'Tests systématiques not_null, unique, accepted_values et fraîcheur documentés dans le schéma dbt.',
        tradeoff:
          'Adopter dbt + SQL analytique apporte la testabilité, le lineage et la lisibilité attendus sur le marché Modern Data Stack.',
      },
      {
        id: 'scouting-engine',
        code: 'L-05',
        label: 'Moteur Similarités',
        subtitle: 'Scouts & Analystes',
        x: 715,
        y: 185,
        role: 'Calcul des vecteurs de profil par joueur, identification des forces/faiblesses relatives au rôle et suivi des trajectoires d’un patch à l’autre.',
        cadence: 'Calcul post-mart',
        stack: ['TypeScript', 'Cosine Similarity', 'Dataviz SVG'],
        reliability:
          'Logique de normalisation et de calcul de distance couverte par tests unitaires déterministes.',
        tradeoff:
          'Métriques interprétables (percentiles + écarts par axe) plutôt qu’une boîte noire ML, afin qu’un coach ou scout comprenne immédiatement le pourquoi.',
      },
    ],
    edges: [
      { id: 'le1', from: 'riot-api', to: 'raw-layer', label: 'ingest' },
      { id: 'le2', from: 'raw-layer', to: 'airflow-lod', label: 'trigger' },
      { id: 'le3', from: 'airflow-lod', to: 'dbt-sql', label: 'dbt run/test' },
      { id: 'le4', from: 'dbt-sql', to: 'scouting-engine', label: 'marts' },
    ],
  },
];
