interface RadarChartProps {
  data: number[];
  labels: string[];
  size?: number;
}

export default function RadarChart({ data, labels, size = 280 }: RadarChartProps) {
  const center = size / 2;
  const radius = size * 0.35;
  const levels = 4;
  const angleSlice = (Math.PI * 2) / data.length;

  const getCoordinates = (value: number, index: number) => {
    const angle = index * angleSlice - Math.PI / 2;
    const r = (value / 100) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const gridPaths = Array.from({ length: levels }, (_, i) => {
    const levelRadius = ((i + 1) / levels) * radius;
    const points = data.map((_, idx) => {
      const angle = idx * angleSlice - Math.PI / 2;
      return `${center + levelRadius * Math.cos(angle)},${center + levelRadius * Math.sin(angle)}`;
    });
    return points.join(' ');
  });

  const dataPoints = data.map((value, i) => getCoordinates(value, i));
  const dataPath = dataPoints.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <svg width={size} height={size} className="mx-auto">
      {/* Grid */}
      {gridPaths.map((points, i) => (
        <polygon
          key={i}
          points={points}
          fill="none"
          stroke="rgba(27, 67, 50, 0.1)"
          strokeWidth={1}
        />
      ))}

      {/* Axis lines */}
      {data.map((_, i) => {
        const angle = i * angleSlice - Math.PI / 2;
        const x = center + radius * Math.cos(angle);
        const y = center + radius * Math.sin(angle);
        return (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={x}
            y2={y}
            stroke="rgba(27, 67, 50, 0.1)"
            strokeWidth={1}
          />
        );
      })}

      {/* Data area */}
      <polygon
        points={dataPath}
        fill="rgba(224, 122, 95, 0.25)"
        stroke="#E07A5F"
        strokeWidth={2}
      />

      {/* Data points */}
      {dataPoints.map((point, i) => (
        <circle
          key={i}
          cx={point.x}
          cy={point.y}
          r={4}
          fill="#E07A5F"
        />
      ))}

      {/* Labels */}
      {labels.map((label, i) => {
        const angle = i * angleSlice - Math.PI / 2;
        const labelRadius = radius + 24;
        const x = center + labelRadius * Math.cos(angle);
        const y = center + labelRadius * Math.sin(angle);
        return (
          <text
            key={i}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-xs fill-stone/70 font-medium"
          >
            {label}
          </text>
        );
      })}
    </svg>
  );
}
