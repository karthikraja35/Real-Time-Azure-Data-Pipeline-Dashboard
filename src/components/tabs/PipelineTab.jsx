import { PIPELINE_SECTIONS } from '../constants';
import styles from '../styles';

export default function PipelineTab() {
  return (
    <div style={styles.grid2}>
      {PIPELINE_SECTIONS.map(sec => (
        <div key={sec.title} style={styles.card}>
          <div style={{ ...styles.cardTitle, color: sec.color }}>
            ▸ {sec.title.toUpperCase()}
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {sec.items.map((item, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13, color: '#cbd5e1' }}>
                <span style={{ color: sec.color, fontSize: 10, marginTop: 3, flexShrink: 0 }}>◆</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
