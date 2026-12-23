import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassTabs } from '@skylence-ai/liquidglass-solid'
import { createSignal, type JSX } from 'solid-js'

const OPTIONS = [
  { value: 'overview', label: 'Overview' },
  { value: 'activity', label: 'Activity' },
  { value: 'settings', label: 'Settings' },
]

// Tabs of their own: `defaultValue` picks the first one, `onValueChange` hears each choice. A click, the left
// and right arrows, Home and End all move the glass lens.
export function TabsBasicDemo(): JSX.Element {
  const [chosen, setChosen] = createSignal('overview')
  return (
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassTabs aria-label="Project" options={OPTIONS} defaultValue="overview" onValueChange={setChosen} />
      <p role="status" class="h-5 text-ui text-muted-foreground">
        Chosen: {chosen()}
      </p>
    </div>
  )
}
