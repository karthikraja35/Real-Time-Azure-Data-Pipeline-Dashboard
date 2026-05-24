import { DEVOPS_PIPELINES, TERRAFORM_RESOURCES, ENVS } from '../constants';
import styles from '../styles';

const statusColor = (s) =>
  s === 'passed' ? '#7fff6f' : s === 'running' ? '#ffd700' : '#ff6b35';

export default function CiCdTab({ activeEnv, setActiveEnv }) {
  return (
    <div style={styles.grid2}>
      {/* DevOps pipelines */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>▸ AZURE DEVOPS PIPELINES</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
          {DEVOPS_PIPELINES.map(p => (
            <div key={p.name} style={{
              ...styles.alertRow,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              borderLeft: `3px solid ${statusColor(p.status)}`,
            }}>
              <div>
                <div style={{ fontSize: 13, color: '#e2e8f0', fontFamily: 'monospace' }}>{p.name}</div>
                <div style={{ fontSize: 10, color: '#64748b', marginTop: 2 }}>
                  env: {p.env} · {p.dur}
                </div>
              </div>
              <span style={{
                fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1,
                color: statusColor(p.status),
              }}>
                {p.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Terraform resources */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>▸ TERRAFORM IaC</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
          {TERRAFORM_RESOURCES.map(r => (
            <div key={r} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '8px 12px', background: '#0a0f1e',
              borderRadius: 6, fontSize: 12, fontFamily: 'monospace',
            }}>
              <span style={{ color: '#94a3b8' }}>{r}</span>
              <span style={{ color: '#7fff6f', fontSize: 10, textTransform: 'uppercase', letterSpacing: 1 }}>
                ✓ managed
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Environment promotion */}
      <div style={{ ...styles.card, gridColumn: '1 / -1' }}>
        <div style={styles.cardTitle}>▸ ENVIRONMENT PROMOTION FLOW</div>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 0, marginTop: 16,
        }}>
          {ENVS.map((e, i) => (
            <div key={e} style={{ display: 'flex', alignItems: 'center' }}>
              <button
                onClick={() => setActiveEnv(e)}
                style={{
                  padding: '20px 32px', borderRadius: 8,
                  border: `2px solid ${activeEnv === e ? '#00d4ff' : '#1e293b'}`,
                  background: activeEnv === e ? '#1e3a5f' : '#0a0f1e',
                  cursor: 'pointer',
                  textAlign: 'center', minWidth: 140,
                  transition: 'all 0.3s',
                }}
              >
                <div style={{
                  fontSize: 12, fontWeight: 800,
                  fontFamily: "'Syne', sans-serif", letterSpacing: 2,
                  textTransform: 'uppercase',
                  color: activeEnv === e ? '#00d4ff' : '#64748b',
                }}>
                  {e}
                </div>
                <div style={{
                  fontSize: 10, marginTop: 4,
                  fontFamily: 'monospace',
                  color: activeEnv === e ? '#94a3b8' : '#475569',
                }}>
                  {e === 'dev' ? 'Feature branch' : e === 'staging' ? 'Integration tests' : 'Live traffic'}
                </div>
              </button>
              {i < ENVS.length - 1 && (
                <div style={{ fontSize: 20, color: '#1e293b', margin: '0 8px' }}>→</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
