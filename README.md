# ⚡ Real-Time Azure Data Pipeline Dashboard

A production-grade React dashboard visualising a full **Medallion Architecture** (Bronze → Silver → Gold) streaming data pipeline built on Azure.

![Dashboard Preview](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)
![Azure](https://img.shields.io/badge/Azure-Data%20Engineering-0078D4?style=flat&logo=microsoftazure)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)

---

## 🏗️ Architecture

```
Event Hubs (4 topics)
    │  orders · clickstream · IoT sensors · payments
    │  42,000+ records/sec
    ▼
Azure Data Factory  ──────────────────────────────────────────
    │  Batch ingestion → ADLS Gen2                            │
    │  Schema drift detection + auto-retry                    │
    ▼                                                         │
Azure Databricks (Spark Structured Streaming)                 │
    │  CDC MERGE INTO · Late-arrival watermarks (30 min)      │
    │  Schema evolution · Hourly KPI aggregations             │
    ▼                                                         │
Delta Lake                                                    │
    Bronze  →  Silver  →  Gold                                │
    (raw)      (CDC/clean)  (KPI aggregations)                │
    ▼                                                         │
Azure Synapse Analytics (COPY INTO)  ◄────────────────────────┘
    │  Dedicated SQL Pool DW2000c · 50 GB+/day
    ▼
Power BI  (sub-minute refresh)
```

---

## 🚀 Features

### Live Dashboard
- **6 KPI tiles** — records/sec, latency, daily throughput, active Spark jobs, error rate, sync lag — updating every 1.2 s
- **Sparkline charts** on throughput and latency KPIs
- **Environment switcher** — dev / staging / prod

### 5 Navigable Tabs

| Tab | Content |
|-----|---------|
| **Overview** | Animated pipeline flow diagram, Event Hub topic throughput bars + sparklines, system alerts |
| **Pipeline** | Config cards for ADF, Databricks, Delta Lake, Synapse |
| **Medallion** | Bronze→Silver→Gold ring gauges, health %, layer throughput stats |
| **Topics** | Per-topic deep metrics — rate, avg, partitions, consumer lag, sparklines |
| **CI/CD** | Azure DevOps pipeline run statuses, Terraform IaC resource inventory, env promotion flow |

---

## 🛠️ Tech Stack

### Backend / Cloud (architecture modelled)
| Service | Role |
|---------|------|
| **Azure Event Hubs** | Kafka-compatible ingestion for 4 topics |
| **Azure Data Factory** | Batch orchestration, schema drift, ADLS Gen2 sink |
| **Azure Databricks** | Spark Structured Streaming, CDC, Delta merges |
| **Delta Lake** | ACID storage layer, time travel, schema evolution |
| **Azure Synapse Analytics** | Dedicated SQL pool, COPY INTO, Power BI source |
| **Azure DevOps** | CI/CD pipelines for all components |
| **Terraform** | IaC for dev / staging / prod environments |

### Frontend
| Library | Version |
|---------|---------|
| React | 18 |
| Custom SVG charts | (no chart library dependency) |
| JetBrains Mono + Syne | Google Fonts |

---

## 📦 Getting Started

### Prerequisites
- Node.js ≥ 16
- npm ≥ 8

### Install & run

```bash
# Clone
git clone https://github.com/<your-username>/azure-pipeline-dashboard.git
cd azure-pipeline-dashboard

# Install dependencies
npm install

# Start dev server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
```

Output is in the `build/` directory — ready to deploy to Azure Static Web Apps, Vercel, or Netlify.

---

## 🗂️ Project Structure

```
azure-pipeline-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── index.js                  # React entry point
│   ├── index.css                 # Global styles & animations
│   ├── App.js                    # Root component
│   └── components/
│       ├── AzureDataPipelineDashboard.jsx   # Main dashboard shell
│       ├── Sparkline.jsx                    # SVG sparkline chart
│       ├── RingGauge.jsx                    # SVG ring / donut gauge
│       ├── constants.js                     # All data constants & mock generator
│       ├── styles.js                        # Shared style objects
│       └── tabs/
│           ├── OverviewTab.jsx
│           ├── PipelineTab.jsx
│           ├── MedallionTab.jsx
│           ├── TopicsTab.jsx
│           └── CiCdTab.jsx
├── package.json
└── README.md
```

---

## 🔧 Extending with Real Data

To connect to live Azure services, replace the `generateMetrics()` simulation in `constants.js` with API calls:

```js
// Example: fetch live metrics from your Azure Function / API Management endpoint
const response = await fetch('https://<your-api>.azurewebsites.net/api/metrics');
const metrics  = await response.json();
```

Recommended sources:
- **Event Hubs metrics** → Azure Monitor REST API
- **Databricks job status** → Databricks Jobs API 2.1
- **Synapse SQL metrics** → Azure Monitor / DMVs
- **ADF pipeline runs** → ADF REST API v2

---

## 📄 License

MIT — free to use, adapt, and deploy.
