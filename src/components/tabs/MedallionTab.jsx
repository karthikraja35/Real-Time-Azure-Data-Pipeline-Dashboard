import RingGauge from '../RingGauge';
import { LAYERS } from '../constants';
import styles from '../styles';

const LAYER_STATS = [
  { layer: 'Bronze', writes: '42,000+', reads: 'N/A',    format: 'Parquet/JSON' },
  { layer: 'Silver', writes: '39,480',  reads: '42,000', format: 'Delta Lake'   },
  { layer: 'Gold',   writes: '3,200',   reads: '39,480', format: 'Delta + SQL'  },
];

export default function MedallionTab() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {LAYERS.map((l, i) => (
        <div key={l.name} style={{ ...styles.card, position: 'relative', overflow: 'hidden' }}>
          {/* Coloured left border */}
          <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 4, background: l.color }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 20, paddingLeft: 16 }}>
            <RingGauge pct={l.pct} color={l.color} size={64} />

            <div style={{ flex: 1 }}>
              <div style={{
                fontSize: 22, fontWeight: 800, color: l.color,
                fontFamily: "'Syne', sans-serif", letterSpacing: 2,
              }}>
                {l.name}
              </div>
              <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>{l.desc}</div>
              <div style={styles.barBg}>
                <div style={{
                  ...styles.barFill,
                  width: `${l.pct}%`,
                  background: l.color,
                  transition: 'width 1.2s ease',
                  marginTop: 10,
                }} />
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 11, color: '#64748b', fontFamily: 'monospace' }}>HEALTH</div>
              <div style={{
                fontSize: 28, fontWeight: 800, color: l.color,
                fontFamily: "'JetBrains Mono', monospace",
              }}>
                {l.pct}%
              </div>
            </div>
          </div>

          {i < LAYERS.length - 1 && (
            <div style={{ textAlign: 'center', marginTop: 12, fontSize: 18, color: '#334155' }}>↓</div>
          )}
        </div>
      ))}

      {/* Throughput stats table */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>▸ LAYER THROUGHPUT STATS</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginTop: 8 }}>
          {LAYER_STATS.map(r => (
            <div key={r.layer} style={{ background: '#0a0f1e', borderRadius: 8, padding: '14px 16px' }}>
              <div style={{
                fontSize: 14, fontWeight: 700, color: '#e2e8f0', marginBottom: 10,
                fontFamily: "'Syne', sans-serif", letterSpacing: 1,
              }}>
                {r.layer}
              </div>
              {[['Writes/s', r.writes], ['Reads/s', r.reads], ['Format', r.format]].map(([k, v]) => (
                <div key={k} style={{
                  display: 'flex', justifyContent: 'space-between',
                  fontSize: 12, color: '#64748b', marginBottom: 5,
                }}>
                  <span>{k}</span>
                  <span style={{ color: '#94a3b8', fontFamily: 'monospace' }}>{v}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
