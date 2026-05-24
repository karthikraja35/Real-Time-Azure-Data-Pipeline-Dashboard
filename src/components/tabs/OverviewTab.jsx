import Sparkline from '../Sparkline';
import { TOPICS, PIPELINE_STEPS, INITIAL_ALERTS } from '../constants';
import styles from '../styles';

export default function OverviewTab({ topicRates }) {
  return (
    <div style={styles.grid2}>
      {/* Pipeline flow */}
      <div style={{ ...styles.card, gridColumn: '1 / -1' }}>
        <div style={styles.cardTitle}>▸ PIPELINE FLOW</div>
        <div style={styles.pipelineFlow}>
          {PIPELINE_STEPS.map((s, i) => (
            <div key={i} style={styles.pipeStep}>
              <div style={styles.pipeIconWrap}>
                <div style={styles.pipeIcon}>{s.icon}</div>
                {i < PIPELINE_STEPS.length - 1 && (
                  <div style={styles.pipeArrow}>
                    <div style={{ ...styles.pipeArrowLine, animationDelay: `${i * 0.18}s` }} />
                    <div style={styles.pipeArrowHead}>▶</div>
                  </div>
                )}
              </div>
              <div style={styles.pipeLabel}>{s.label}</div>
              <div style={styles.pipeSub}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Topic rates */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>▸ EVENT HUB TOPICS</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {TOPICS.map(t => {
            const rate = topicRates[t.id]?.slice(-1)[0] || t.base;
            const pct  = Math.min(100, Math.round((rate / 20000) * 100));
            return (
              <div key={t.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ color: t.color, fontSize: 13, fontFamily: 'monospace' }}>
                    {t.icon} {t.label}
                  </span>
                  <span style={{ color: '#94a3b8', fontSize: 12, fontFamily: 'monospace' }}>
                    {rate.toLocaleString()} rec/s
                  </span>
                </div>
                <div style={styles.barBg}>
                  <div style={{
                    ...styles.barFill,
                    width: `${pct}%`,
                    background: t.color,
                    transition: 'width 0.9s ease',
                  }} />
                </div>
                {topicRates[t.id]?.length > 1 && (
                  <div style={{ marginTop: 4 }}>
                    <Sparkline data={topicRates[t.id]} color={t.color} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Alerts */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>▸ SYSTEM ALERTS</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {INITIAL_ALERTS.map((a, i) => (
            <div key={i} style={{
              ...styles.alertRow,
              borderLeft: `3px solid ${
                a.level === 'warn' ? '#ffd700' :
                a.level === 'ok'   ? '#7fff6f' : '#00d4ff'
              }`,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                <span style={{
                  fontSize: 10, fontFamily: 'monospace',
                  color: a.level === 'warn' ? '#ffd700' : a.level === 'ok' ? '#7fff6f' : '#00d4ff',
                  textTransform: 'uppercase', letterSpacing: 1,
                }}>
                  {a.level}
                </span>
                <span style={{ fontSize: 10, color: '#64748b', fontFamily: 'monospace' }}>{a.ts}</span>
              </div>
              <div style={{ fontSize: 12, color: '#cbd5e1', lineHeight: 1.4 }}>{a.msg}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
