import { useState, useEffect } from 'react';
import Sparkline from './Sparkline';
import OverviewTab  from './tabs/OverviewTab';
import PipelineTab  from './tabs/PipelineTab';
import MedallionTab from './tabs/MedallionTab';
import TopicsTab    from './tabs/TopicsTab';
import CiCdTab      from './tabs/CiCdTab';
import { TOPICS, ENVS, generateMetrics } from './constants';
import styles from './styles';

const TABS = ['overview', 'pipeline', 'medallion', 'topics', 'cicd'];

const KPI_DEFS = (m) => [
  { label: 'Records / sec',   val: m.throughput.toLocaleString(),              color: '#00d4ff', sparkKey: 'throughput' },
  { label: 'End-to-end ms',   val: `${m.latencyMs} ms`,                        color: '#7fff6f', sparkKey: 'latency'    },
  { label: 'Daily throughput',val: `${m.dailyGB} GB`,                           color: '#ffd700', sparkKey: null         },
  { label: 'Active Spark jobs',val: String(m.activeJobs),                       color: '#c084fc', sparkKey: null         },
  { label: 'Error rate',      val: `${(m.errorRate * 100).toFixed(2)}%`,        color: '#ff6b35', sparkKey: null         },
  { label: 'Sync lag',        val: `${m.syncLag} s`,                            color: '#f472b6', sparkKey: null         },
];

export default function AzureDataPipelineDashboard() {
  const [metrics,    setMetrics]    = useState(generateMetrics());
  const [history,    setHistory]    = useState({ throughput: [], latency: [] });
  const [topicRates, setTopicRates] = useState(
    Object.fromEntries(TOPICS.map(t => [t.id, []]))
  );
  const [activeEnv,  setActiveEnv]  = useState('prod');
  const [activeTab,  setActiveTab]  = useState('overview');
  const [tick,       setTick]       = useState(0);
  const [time,       setTime]       = useState(new Date().toLocaleTimeString('en-GB'));

  // Live data simulation
  useEffect(() => {
    const id = setInterval(() => {
      const m = generateMetrics();
      setMetrics(m);
      setTick(t => t + 1);
      setTime(new Date().toLocaleTimeString('en-GB'));
      setHistory(h => ({
        throughput: [...h.throughput.slice(-29), m.throughput],
        latency:    [...h.latency.slice(-29),    m.latencyMs],
      }));
      setTopicRates(prev =>
        Object.fromEntries(
          TOPICS.map(t => [
            t.id,
            [...(prev[t.id] || []).slice(-19),
              t.base + Math.floor(Math.random() * t.base * 0.15)],
          ])
        )
      );
    }, 1200);
    return () => clearInterval(id);
  }, []);

  const kpis = KPI_DEFS(metrics);

  return (
    <div style={styles.root}>
      {/* Background grid */}
      <div style={styles.bgGrid} />

      {/* ── Header ── */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.logo}>
            <span style={styles.logoDot} />
            <span style={{ ...styles.logoText, color: '#00d4ff' }}>AZURE</span>
            <span style={styles.logoText}> PIPELINE</span>
          </div>
          <div style={styles.headerSub}>Real-Time Data Engineering Dashboard</div>
        </div>

        <div style={styles.headerRight}>
          {/* Live indicator */}
          <div style={styles.liveChip}>
            <span style={{ ...styles.liveDot, animation: 'pulse 1.2s infinite' }} />
            LIVE
          </div>

          {/* Environment switcher */}
          <div style={styles.envGroup}>
            {ENVS.map(e => (
              <button key={e} onClick={() => setActiveEnv(e)}
                style={{ ...styles.envBtn, ...(activeEnv === e ? styles.envBtnActive : {}) }}>
                {e}
              </button>
            ))}
          </div>

          <div style={styles.clockBox}>{time} UTC+0</div>
        </div>
      </header>

      {/* ── KPI row ── */}
      <div style={styles.kpiRow}>
        {kpis.map(k => (
          <div key={k.label} style={styles.kpiCard}>
            <div style={{ ...styles.kpiAccent, background: k.color }} />
            <div style={styles.kpiLabel}>{k.label}</div>
            <div style={{ ...styles.kpiVal, color: k.color }}>{k.val}</div>
            {k.sparkKey && history[k.sparkKey]?.length > 1 && (
              <div style={{ marginTop: 6 }}>
                <Sparkline data={history[k.sparkKey]} color={k.color} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ── Tab bar ── */}
      <div style={styles.tabBar}>
        {TABS.map(t => (
          <button key={t} onClick={() => setActiveTab(t)}
            style={{ ...styles.tab, ...(activeTab === t ? styles.tabActive : {}) }}>
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      {/* ── Tab content ── */}
      <div style={styles.content}>
        {activeTab === 'overview'  && <OverviewTab  topicRates={topicRates} />}
        {activeTab === 'pipeline'  && <PipelineTab />}
        {activeTab === 'medallion' && <MedallionTab />}
        {activeTab === 'topics'    && <TopicsTab    topicRates={topicRates} />}
        {activeTab === 'cicd'      && <CiCdTab      activeEnv={activeEnv} setActiveEnv={setActiveEnv} />}
      </div>

      {/* ── Footer ── */}
      <footer style={styles.footer}>
        <span>Azure Data Pipeline Dashboard · Medallion Architecture · {tick} updates</span>
        <span style={{ color: '#334155' }}>ADF · Databricks · Synapse · Delta Lake · Event Hubs · Power BI</span>
      </footer>
    </div>
  );
}
