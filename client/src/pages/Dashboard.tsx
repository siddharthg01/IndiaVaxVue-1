import { useState, useMemo } from "react";
import { Activity, Syringe, Users, Shield } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { StatCard } from "@/components/StatCard";
import { IndiaMap } from "@/components/IndiaMap";
import { VaccinationChart } from "@/components/VaccinationChart";
import { ColorLegend } from "@/components/ColorLegend";
import { vaccinationData } from "@/data/vaccinationData";

export default function Dashboard() {
  const [hoveredState, setHoveredState] = useState<string | null>(null);

  const stats = useMemo(() => {
    const totalVaccinations = vaccinationData.reduce((sum, d) => sum + d.total, 0);
    const totalPartial = vaccinationData.reduce((sum, d) => sum + d.partialVaccinated, 0);
    const totalFully = vaccinationData.reduce((sum, d) => sum + d.totallyVaccinated, 0);
    const totalPrecaution = vaccinationData.reduce((sum, d) => sum + d.precautionDose, 0);

    return {
      total: totalVaccinations,
      partial: totalPartial,
      fully: totalFully,
      precaution: totalPrecaution
    };
  }, []);

  const formatLargeNumber = (num: number) => {
    if (num >= 1000000000) return `${(num / 1000000000).toFixed(2)}B`;
    if (num >= 10000000) return `${(num / 10000000).toFixed(1)}Cr`;
    return num.toString();
  };

  const minTotal = Math.min(...vaccinationData.map(d => d.total));
  const maxTotal = Math.max(...vaccinationData.map(d => d.total));

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2">
              <Activity className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">India Vaccination Dashboard</h1>
              <p className="text-xs text-muted-foreground">State-wise vaccination progress</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 lg:px-6 py-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatCard
            title="Total Vaccinations"
            value={formatLargeNumber(stats.total)}
            icon={Syringe}
            description="All doses administered"
          />
          <StatCard
            title="Partial Vaccinated"
            value={formatLargeNumber(stats.partial)}
            icon={Users}
            description="At least one dose"
          />
          <StatCard
            title="Fully Vaccinated"
            value={formatLargeNumber(stats.fully)}
            icon={Shield}
            description="Complete vaccination"
          />
          <StatCard
            title="Precaution Dose"
            value={formatLargeNumber(stats.precaution)}
            icon={Activity}
            description="Booster doses"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">India Map</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Hover over states to view details
                </p>
              </div>
              <div className="hidden lg:block">
                <ColorLegend min={minTotal} max={maxTotal} />
              </div>
            </div>
            <div className="bg-card border rounded-lg p-6 h-[500px] flex items-center justify-center">
              <IndiaMap
                data={vaccinationData}
                hoveredState={hoveredState}
                onStateHover={setHoveredState}
              />
            </div>
            <div className="lg:hidden">
              <ColorLegend min={minTotal} max={maxTotal} />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Vaccination Statistics</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Top performing states by total doses
              </p>
            </div>
            <VaccinationChart
              data={vaccinationData}
              hoveredState={hoveredState}
              onStateHover={setHoveredState}
            />
          </div>
        </div>
      </main>

      <footer className="border-t mt-16 py-8">
        <div className="container mx-auto px-4 lg:px-6 text-center text-sm text-muted-foreground">
          <p>India Vaccination Dashboard - Data as of August 2024</p>
        </div>
      </footer>
    </div>
  );
}
