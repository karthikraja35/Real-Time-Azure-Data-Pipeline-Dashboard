/**
 * Sparkline — lightweight inline SVG line chart
 * Props: data (number[]), color (string), width?, height?
 */
export default function Sparkline({ data, color, width = 120, height = 32 }) {
  if (!data || data.length < 2) return null;

  const max   = Math.max(...data);
  const min   = Math.min(...data);
  const range = max - min || 1;

  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((v - min) / range) * height;
      return `${x},${y}`;
    })
    .join(' ');

  const areaPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <svg width={width} height={height} style={{ overflow: 'visible', display: 'block' }}>
      {/* Area fill */}
      <polyline
        points={areaPoints}
        fill={color}
        opacity="0.08"
      />
      {/* Line */}
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Latest value dot */}
      {data.length > 0 && (() => {
        const last = data[data.length - 1];
        const x = width;
        const y = height - ((last - min) / range) * height;
        return (
          <circle cx={x} cy={y} r="2.5" fill={color} opacity="0.9" />
        );
      })()}
    </svg>
  );
}
