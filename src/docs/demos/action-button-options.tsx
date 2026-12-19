import '@skylence-ai/liquidglass-react/glass.css'
import { GlassActionButton } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

const run = (): Promise<void> => wait(1200)

// `size` is `sm`, `md` (the default) or `lg`: 32, 40 or 48 px high. `material="tinted"` takes its colour from a
// background class, as GlassButton's does. `disabled` is the button's own and keeps the press away.
export function ActionButtonOptionsDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-6 rounded-xl bg-stage p-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassActionButton size="sm" pendingLabel="Working" successLabel="Done" resetAfter={1500} onAction={run}>
          Small
        </GlassActionButton>
        <GlassActionButton size="md" pendingLabel="Working" successLabel="Done" resetAfter={1500} onAction={run}>
          Medium
        </GlassActionButton>
        <GlassActionButton size="lg" pendingLabel="Working" successLabel="Done" resetAfter={1500} onAction={run}>
          Large
        </GlassActionButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassActionButton
          material="tinted"
          className="bg-blue-600 text-white"
          pendingLabel="Publishing"
          successLabel="Published"
          resetAfter={1500}
          onAction={run}
        >
          Publish
        </GlassActionButton>
        <GlassActionButton disabled onAction={run}>
          Disabled
        </GlassActionButton>
      </div>
    </div>
  )
}
