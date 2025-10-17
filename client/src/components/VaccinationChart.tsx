import { useMemo } from "react";
import type { VaccinationData } from "@shared/schema";
import { Card } from "@/components/ui/card";

interface VaccinationChartProps {
  data: VaccinationData[];
  hoveredState: string | null;
  onStateHover: (state: string | null) => void;
}

export function VaccinationChart({ data, hoveredState, onStateHover }: VaccinationChartProps) {
  const sortedData = useMemo(() => {
    return [...data].sort((a, b) => b.total - a.total).slice(0, 15);
  }, [data]);

  const maxTotal = Math.max(...sortedData.map(d => d.total));

  const formatNumber = (num: number) => {
    if (num >= 10000000) return `${(num / 10000000).toFixed(1)}Cr`;
    if (num >= 100000) return `${(num / 100000).toFixed(1)}L`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  return (
    <Card className="p-6" data-testid="chart-vaccination">
      <h3 className="text-lg font-semibold mb-6">Top 15 States by Total Vaccinations</h3>
      <div className="space-y-3">
        {sortedData.map((item) => {
          const percentage = (item.total / maxTotal) * 100;
          const isHovered = hoveredState === item.state;

          return (
            <div
              key={item.state}
              className="group"
              onMouseEnter={() => onStateHover(item.state)}
              onMouseLeave={() => onStateHover(null)}
              data-testid={`chart-bar-${item.state.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className={`text-sm font-medium transition-colors ${
                  isHovered ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  {item.state}
                </span>
                <span className="text-sm font-semibold tabular-nums">
                  {formatNumber(item.total)}
                </span>
              </div>
              <div className="h-8 bg-muted rounded-md overflow-hidden cursor-pointer">
                <div
                  className="h-full transition-all duration-300 flex items-center px-3"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: isHovered ? 'hsl(var(--chart-1))' : 'hsl(var(--chart-2))',
                    transform: isHovered ? 'scaleY(1.05)' : 'scaleY(1)',
                  }}
                >
                  {percentage > 25 && (
                    <span className="text-xs font-medium text-primary-foreground">
                      {percentage.toFixed(0)}%
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
