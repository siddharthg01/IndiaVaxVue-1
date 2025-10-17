import { useState } from 'react'
import { IndiaMap } from '../IndiaMap'
import { vaccinationData } from '@/data/vaccinationData'

export default function IndiaMapExample() {
  const [hoveredState, setHoveredState] = useState<string | null>(null)

  return (
    <div className="w-full h-96">
      <IndiaMap 
        data={vaccinationData} 
        hoveredState={hoveredState}
        onStateHover={setHoveredState}
      />
    </div>
  )
}
