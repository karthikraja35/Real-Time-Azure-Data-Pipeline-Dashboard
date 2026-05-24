// ── Event Hub Topics ────────────────────────────────────────────────────────
export const TOPICS = [
  { id: 'orders',      label: 'Orders',      icon: '🛒', color: '#00d4ff', base: 11000 },
  { id: 'clickstream', label: 'Clickstream', icon: '🖱',  color: '#ff6b35', base: 18000 },
  { id: 'iot',         label: 'IoT Sensors', icon: '📡', color: '#7fff6f', base: 8000  },
  { id: 'payments',    label: 'Payments',    icon: '💳', color: '#c084fc', base: 5000  },
];

// ── Medallion Layers ────────────────────────────────────────────────────────
export const LAYERS = [
  { name: 'Bronze', desc: 'Raw Ingestion · Event Hubs / ADLS Gen2',        color: '#cd7f32', pct: 100 },
  { name: 'Silver', desc: 'CDC Merge · Schema Evolution · Watermark',       color: '#c0c0c0', pct: 94  },
  { name: 'Gold',   desc: 'KPI Aggregations · Synapse COPY INTO',           color: '#ffd700', pct: 87  },
];

// ── Pipeline Steps ──────────────────────────────────────────────────────────
export const PIPELINE_STEPS = [
  { label: 'Event Hubs',  sub: '4 topics',          icon: '⚡' },
  { label: 'ADF',         sub: 'Batch + CDC',        icon: '🔄' },
  { label: 'Databricks',  sub: 'Spark Streaming',    icon: '🔥' },
  { label: 'Delta Lake',  sub: 'Bronze→Silver→Gold', icon: '🗄'  },
  { label: 'Synapse',     sub: 'SQL Pool',           icon: '🏛'  },
  { label: 'Power BI',    sub: 'Sub-min refresh',    icon: '📊' },
];

// ── Environments ────────────────────────────────────────────────────────────
export const ENVS = ['dev', 'staging', 'prod'];

// ── Static Alerts ───────────────────────────────────────────────────────────
export const INITIAL_ALERTS = [
  { level: 'warn', msg: 'Schema drift detected on payments topic — v2.3 → v2.4', ts: '14:02:11' },
  { level: 'info', msg: 'Gold layer sync completed — 50.3 GB written to Synapse',  ts: '14:01:55' },
  { level: 'ok',   msg: 'Terraform apply succeeded on prod (3 resources updated)',  ts: '14:00:30' },
];

// ── Pipeline Config Sections ────────────────────────────────────────────────
export const PIPELINE_SECTIONS = [
  {
    title: 'ADF Pipeline', color: '#00d4ff', items: [
      'Batch ingestion → ADLS Gen2',
      'Schema drift detection enabled',
      'Auto retry logic (3 attempts)',
      'Trigger: Tumbling window 15 min',
      'Linked services: 4 active',
    ],
  },
  {
    title: 'Databricks Cluster', color: '#ff6b35', items: [
      'Spark Structured Streaming',
      'CDC merge with Delta MERGE INTO',
      'Late-arrival watermark: 30 min',
      'Schema evolution: addNewColumns',
      'Hourly KPI aggregation jobs',
    ],
  },
  {
    title: 'Delta Lake Config', color: '#7fff6f', items: [
      'ACID transactions enabled',
      'Time travel: 30-day retention',
      'Auto optimize + auto compact',
      'Z-ORDER on event_time, topic_id',
      'Vacuum schedule: daily 02:00 UTC',
    ],
  },
  {
    title: 'Synapse Analytics', color: '#ffd700', items: [
      'COPY INTO from Gold layer',
      'Dedicated SQL pool: DW2000c',
      'Sub-minute refresh latency',
      '50 GB+ daily throughput',
      'PolyBase external tables ready',
    ],
  },
];

// ── DevOps Pipelines ────────────────────────────────────────────────────────
export const DEVOPS_PIPELINES = [
  { name: 'infra-terraform',    status: 'passed',  env: 'prod',    dur: '4m 12s' },
  { name: 'databricks-deploy',  status: 'passed',  env: 'prod',    dur: '2m 48s' },
  { name: 'adf-publish',        status: 'passed',  env: 'staging', dur: '1m 05s' },
  { name: 'synapse-schema-sync',status: 'running', env: 'dev',     dur: '0m 38s' },
  { name: 'powerbi-refresh',    status: 'passed',  env: 'prod',    dur: '0m 52s' },
];

// ── Terraform Resources ─────────────────────────────────────────────────────
export const TERRAFORM_RESOURCES = [
  'azurerm_eventhub_namespace',
  'azurerm_databricks_workspace',
  'azurerm_synapse_workspace',
  'azurerm_data_factory',
  'azurerm_storage_account',
  'azurerm_key_vault',
];

// ── Metric generator ────────────────────────────────────────────────────────
export const generateMetrics = () => ({
  throughput: 42000 + Math.floor(Math.random() * 3000),
  latencyMs:  18    + Math.floor(Math.random() * 8),
  dailyGB:    (50   + Math.random() * 4).toFixed(1),
  activeJobs: 12    + Math.floor(Math.random() * 3),
  errorRate:  (0.01 + Math.random() * 0.02).toFixed(3),
  syncLag:    Math.floor(Math.random() * 45),
});
