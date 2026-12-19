import '@skylence-ai/liquidglass-react/glass.css'
import { GlassTabs } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// Tabs of their own: `defaultValue` picks the first one, `onValueChange` hears each choice. A click, the left
// and right arrows, Home and End all move the glass lens.
const OPTIONS = [
  { value: 'overview', label: 'Overview' },
  { value: 'activity', label: 'Activity' },
  { value: 'settings', label: 'Settings' },
]

export function TabsBasicDemo(): ReactNode {
  const [chosen, setChosen] = useState('overview')
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassTabs aria-label="Project" options={OPTIONS} defaultValue="overview" onValueChange={setChosen} />
      <p role="status" className="h-5 text-ui text-muted-foreground">
        Chosen: {chosen}
      </p>
    </div>
  )
}
