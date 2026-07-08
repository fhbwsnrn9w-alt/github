interface LineChartProps {
  data: number[];
  labels: string[];
  height?: number;
}

export default function LineChart({ data, labels, height = 200 }: LineChartProps) {
  const width = 600;
  const padding = { top: 20, right: 20, bottom: 40, left: 40 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const maxValue = Math.max(...data, 1);
  const minValue = 0;

  const getX = (index: number) => padding.left + (index / (data.length - 1)) * chartWidth;
  const getY = (value: number) => padding.top + chartHeight - ((value - minValue) / (maxValue - minValue)) * chartHeight;

  const pathData = data.map((value, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(value)}`).join(' ');

  const areaPath = `${pathData} L ${getX(data.length - 1)} ${padding.top + chartHeight} L ${getX(0)} ${padding.top + chartHeight} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" style={{ height }}>
      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
        const y = padding.top + chartHeight * (1 - ratio);
        return (
          <g key={i}>
            <line
              x1={padding.left}
              y1={y}
              x2={width - padding.right}
              y2={y}
              stroke="rgba(27, 67, 50, 0.08)"
              strokeWidth={1}
            />
            <text
              x={padding.left - 8}
              y={y}
              textAnchor="end"
              dominantBaseline="middle"
              className="text-[10px] fill-stone/40"
            >
              {Math.round(maxValue * ratio)}
            </text>
          </g>
        );
      })}

      {/* Area */}
      <path d={areaPath} fill="rgba(129, 178, 154, 0.15)" />

      {/* Line */}
      <path
        d={pathData}
        fill="none"
        stroke="#81B29A"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Points */}
      {data.map((value, i) => (
        <circle
          key={i}
          cx={getX(i)}
          cy={getY(value)}
          r={4}
          fill="#81B29A"
          stroke="white"
          strokeWidth={2}
        />
      ))}

      {/* X-axis labels */}
      {labels.map((label, i) => (
        <text
          key={i}
          x={getX(i)}
          y={height - 12}
          textAnchor="middle"
          className="text-[11px] fill-stone/50 font-medium"
        >
          {label}
        </text>
      ))}
    </svg>
  );
}
