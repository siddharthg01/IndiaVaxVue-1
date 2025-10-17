import { StatCard } from '../StatCard'
import { Syringe } from 'lucide-react'

export default function StatCardExample() {
  return (
    <div className="w-80">
      <StatCard 
        title="Total Vaccinations"
        value="2.2B"
        icon={Syringe}
        description="Across all states"
      />
    </div>
  )
}
