import Sparkline from '../Sparkline';
import { TOPICS } from '../constants';
import styles from '../styles';

export default function TopicsTab({ topicRates }) {
  return (
    <div style={styles.grid2}>
      {TOPICS.map(t => {
        const rates = topicRates[t.id] || [];
        const cur   = rates.slice(-1)[0] || t.base;
        const avg   = rates.length
          ? Math.round(rates.reduce((a, b) => a + b, 0) / rates.length)
          : t.base;

        const stats = [
          ['Current',       `${cur.toLocaleString()} rec/s`],
          ['Avg (20s)',      `${avg.toLocaleString()} rec/s`],
          ['Partitions',    t.id === 'clickstream' ? '32' : '16'],
          ['Consumer lag',  `${Math.floor(Math.random() * 150)} ms`],
        ];

        return (
          <div key={t.id} style={{ ...styles.card, borderTop: `2px solid ${t.color}` }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{
                fontSize: 18, fontWeight: 800, color: t.color,
                fontFamily: "'Syne', sans-serif", letterSpacing: 1,
              }}>
                {t.icon} {t.label.toUpperCase()}
              </div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '4px 10px', borderRadius: 4,
                border: `1px solid ${t.color}`, color: t.color,
                fontSize: 10, letterSpacing: 2,
              }}>
                ACTIVE
              </div>
            </div>

            {/* Stats grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 16 }}>
              {stats.map(([k, v]) => (
                <div key={k} style={{ background: '#0a0f1e', borderRadius: 6, padding: '10px 12px' }}>
                  <div style={{
                    fontSize: 10, color: '#64748b', marginBottom: 4,
                    textTransform: 'uppercase', letterSpacing: 1,
                  }}>
                    {k}
                  </div>
                  <div style={{
                    fontSize: 15, fontWeight: 700, color: t.color,
                    fontFamily: "'JetBrains Mono', monospace",
                  }}>
                    {v}
                  </div>
                </div>
              ))}
            </div>

            {/* Sparkline */}
            <div style={{ marginTop: 16 }}>
              <div style={{
                fontSize: 10, color: '#64748b', marginBottom: 6,
                textTransform: 'uppercase', letterSpacing: 1,
              }}>
                20s sparkline
              </div>
              <Sparkline data={rates} color={t.color} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
