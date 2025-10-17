interface ColorLegendProps {
  min: number;
  max: number;
}

export function ColorLegend({ min, max }: ColorLegendProps) {
  const formatNumber = (num: number) => {
    if (num >= 10000000) return `${(num / 10000000).toFixed(0)}Cr`;
    if (num >= 100000) return `${(num / 100000).toFixed(0)}L`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  const breakpoints = [
    min,
    min + (max - min) * 0.25,
    min + (max - min) * 0.5,
    min + (max - min) * 0.75,
    max
  ];

  return (
    <div className="rounded-lg border bg-card p-4 shadow-sm" data-testid="legend-color">
      <h3 className="text-sm font-semibold mb-3">Total Vaccinations</h3>
      <div className="space-y-2">
        <div className="h-6 rounded-md bg-gradient-to-r from-chart-5 via-chart-2 to-chart-1" />
        <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
          <span>{formatNumber(breakpoints[0])}</span>
          <span>{formatNumber(breakpoints[2])}</span>
          <span>{formatNumber(breakpoints[4])}</span>
        </div>
      </div>
    </div>
  );
}
