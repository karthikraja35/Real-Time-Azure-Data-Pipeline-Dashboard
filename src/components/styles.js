const styles = {
  root: {
    minHeight: '100vh',
    background: '#060b18',
    color: '#e2e8f0',
    fontFamily: "'JetBrains Mono', monospace",
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    overflow: 'hidden',
  },
  bgGrid: {
    position: 'fixed',
    inset: 0,
    backgroundImage: `
      linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)
    `,
    backgroundSize: '48px 48px',
    pointerEvents: 'none',
    zIndex: 0,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 28px',
    borderBottom: '1px solid #0f1f3d',
    background: 'rgba(6,11,24,0.9)',
    backdropFilter: 'blur(8px)',
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
  headerLeft:  { display: 'flex', flexDirection: 'column', gap: 4 },
  logo:        { display: 'flex', alignItems: 'center', gap: 8 },
  logoDot: {
    width: 8, height: 8, borderRadius: '50%',
    background: '#00d4ff',
    boxShadow: '0 0 10px #00d4ff',
  },
  logoText: {
    fontSize: 18, fontWeight: 800, color: '#e2e8f0',
    fontFamily: "'Syne', sans-serif", letterSpacing: 3,
  },
  headerSub: { fontSize: 10, color: '#334155', letterSpacing: 2, textTransform: 'uppercase' },
  headerRight: { display: 'flex', alignItems: 'center', gap: 16 },
  liveChip: {
    display: 'flex', alignItems: 'center', gap: 6,
    padding: '4px 10px', borderRadius: 4,
    border: '1px solid #00d4ff', color: '#00d4ff',
    fontSize: 10, letterSpacing: 2,
  },
  liveDot: { width: 6, height: 6, borderRadius: '50%', background: '#00d4ff' },
  envGroup: { display: 'flex', gap: 4 },
  envBtn: {
    padding: '4px 12px', borderRadius: 4, border: '1px solid #1e293b',
    background: 'transparent', color: '#64748b',
    fontSize: 11, cursor: 'pointer', letterSpacing: 1,
    fontFamily: "'JetBrains Mono', monospace",
    textTransform: 'uppercase',
    transition: 'all 0.2s',
  },
  envBtnActive: {
    background: '#0f1f3d', color: '#00d4ff', borderColor: '#00d4ff',
  },
  clockBox: { fontSize: 11, color: '#334155', letterSpacing: 1 },

  kpiRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(6, 1fr)',
    gap: 1,
    background: '#0f1f3d',
    borderBottom: '1px solid #0f1f3d',
    position: 'relative', zIndex: 1,
  },
  kpiCard: {
    background: '#060b18',
    padding: '16px 20px',
    position: 'relative',
    overflow: 'hidden',
  },
  kpiAccent: { position: 'absolute', top: 0, left: 0, right: 0, height: 2 },
  kpiLabel: { fontSize: 9, color: '#475569', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 6 },
  kpiVal:   { fontSize: 22, fontWeight: 700, letterSpacing: -0.5 },

  tabBar: {
    display: 'flex', gap: 0,
    borderBottom: '1px solid #0f1f3d',
    background: '#060b18',
    position: 'sticky', top: 73, zIndex: 9,
    paddingLeft: 24,
  },
  tab: {
    padding: '12px 24px', border: 'none', background: 'transparent',
    color: '#475569', cursor: 'pointer', fontSize: 11, letterSpacing: 2,
    fontFamily: "'JetBrains Mono', monospace",
    borderBottom: '2px solid transparent',
    transition: 'all 0.2s',
  },
  tabActive: { color: '#00d4ff', borderBottom: '2px solid #00d4ff' },

  content: {
    flex: 1, padding: '24px 28px',
    position: 'relative', zIndex: 1,
    overflowY: 'auto',
  },
  grid2: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 16,
  },
  card: {
    background: '#0a0f1e',
    border: '1px solid #0f1f3d',
    borderRadius: 8,
    padding: '20px 24px',
    transition: 'border-color 0.2s',
  },
  cardTitle: {
    fontSize: 10, color: '#00d4ff', letterSpacing: 2,
    textTransform: 'uppercase', marginBottom: 16,
    fontWeight: 700,
  },

  pipelineFlow: {
    display: 'flex', alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 0',
    overflowX: 'auto',
  },
  pipeStep:     { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flexShrink: 0 },
  pipeIconWrap: { display: 'flex', alignItems: 'center' },
  pipeIcon: {
    width: 48, height: 48, borderRadius: 12,
    background: '#0f1f3d', border: '1px solid #1e3a5f',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 22,
  },
  pipeArrow:     { display: 'flex', alignItems: 'center', width: 48 },
  pipeArrowLine: {
    flex: 1, height: 1,
    background: 'linear-gradient(90deg, #1e3a5f, #00d4ff, #1e3a5f)',
    backgroundSize: '200%',
    animation: 'flow 2s linear infinite',
  },
  pipeArrowHead: { color: '#00d4ff', fontSize: 10 },
  pipeLabel:     { fontSize: 11, color: '#94a3b8', letterSpacing: 0.5, textAlign: 'center' },
  pipeSub:       { fontSize: 9,  color: '#334155', textAlign: 'center' },

  barBg: {
    height: 4, borderRadius: 2,
    background: '#0f1f3d', overflow: 'hidden',
  },
  barFill: {
    height: '100%', borderRadius: 2,
    boxShadow: '0 0 6px currentColor',
  },

  alertRow: {
    padding: '10px 12px',
    background: '#060b18',
    borderRadius: 4,
    paddingLeft: 12,
  },

  footer: {
    display: 'flex', justifyContent: 'space-between',
    padding: '10px 28px',
    fontSize: 9, color: '#1e293b', letterSpacing: 1,
    borderTop: '1px solid #0f1f3d',
    background: '#060b18',
    position: 'relative', zIndex: 1,
  },
};

export default styles;
