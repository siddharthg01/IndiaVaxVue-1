import { useState } from "react";
import type { VaccinationData } from "@shared/schema";
import { stateCoordinates } from "@/data/vaccinationData";

interface IndiaMapProps {
  data: VaccinationData[];
  hoveredState: string | null;
  onStateHover: (state: string | null) => void;
}

export function IndiaMap({ data, hoveredState, onStateHover }: IndiaMapProps) {
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);

  const minTotal = Math.min(...data.map(d => d.total));
  const maxTotal = Math.max(...data.map(d => d.total));

  const getColor = (total: number) => {
    const normalized = (total - minTotal) / (maxTotal - minTotal);
    
    if (normalized < 0.2) return "hsl(var(--chart-5))";
    if (normalized < 0.4) return "hsl(var(--chart-4))";
    if (normalized < 0.6) return "hsl(var(--chart-2))";
    if (normalized < 0.8) return "hsl(var(--chart-1))";
    return "hsl(var(--chart-3))";
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-IN').format(num);
  };

  const hoveredData = hoveredState ? data.find(d => d.state === hoveredState) : null;

  const handleMouseMove = (e: React.MouseEvent<SVGCircleElement>, state: string) => {
    const rect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
    if (rect) {
      setTooltipPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
    onStateHover(state);
  };

  return (
    <div className="relative w-full h-full" data-testid="map-india">
      <svg
        viewBox="0 0 500 450"
        className="w-full h-full"
        style={{ maxHeight: '500px' }}
      >
        {data.map((item) => {
          const coords = stateCoordinates[item.state];
          if (!coords) return null;

          const isHovered = hoveredState === item.state;
          const color = getColor(item.total);

          return (
            <circle
              key={item.state}
              cx={coords.x}
              cy={coords.y}
              r={isHovered ? 14 : 12}
              fill={color}
              stroke={isHovered ? "hsl(var(--primary))" : "hsl(var(--border))"}
              strokeWidth={isHovered ? 2.5 : 1}
              className="transition-all duration-200 cursor-pointer"
              onMouseEnter={(e) => handleMouseMove(e, item.state)}
              onMouseMove={(e) => handleMouseMove(e, item.state)}
              onMouseLeave={() => {
                onStateHover(null);
                setTooltipPos(null);
              }}
              data-testid={`map-state-${item.state.toLowerCase().replace(/\s+/g, '-')}`}
              style={{
                filter: isHovered ? 'brightness(1.15)' : 'none'
              }}
            />
          );
        })}
      </svg>

      {hoveredData && tooltipPos && (
        <div
          className="absolute z-50 rounded-lg border bg-popover p-4 shadow-lg pointer-events-none"
          style={{
            left: tooltipPos.x + 20,
            top: tooltipPos.y - 60,
            minWidth: '250px'
          }}
          data-testid="tooltip-map"
        >
          <h4 className="font-semibold mb-2">{hoveredData.state}</h4>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total:</span>
              <span className="font-medium tabular-nums">{formatNumber(hoveredData.total)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Partial:</span>
              <span className="tabular-nums">{formatNumber(hoveredData.partialVaccinated)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Fully:</span>
              <span className="tabular-nums">{formatNumber(hoveredData.totallyVaccinated)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Precaution:</span>
              <span className="tabular-nums">{formatNumber(hoveredData.precautionDose)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
