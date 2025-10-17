import { useState } from 'react'
import { VaccinationChart } from '../VaccinationChart'
import { vaccinationData } from '@/data/vaccinationData'

export default function VaccinationChartExample() {
  const [hoveredState, setHoveredState] = useState<string | null>(null)

  return (
    <div className="w-full max-w-2xl">
      <VaccinationChart 
        data={vaccinationData}
        hoveredState={hoveredState}
        onStateHover={setHoveredState}
      />
    </div>
  )
}
