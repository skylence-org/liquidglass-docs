import '@skylence-ai/liquidglass-react/glass.css'
import { GlassActionButton } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// `onAction` runs on press. Return a promise and the button stays pending (a spinner, `pendingLabel`,
// `aria-busy`) until it settles, then shows `successLabel` with a check. `resetAfter` takes it back to
// idle 2 seconds after a success.
export function ActionButtonBasicDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
      <GlassActionButton pendingLabel="Saving" successLabel="Saved" resetAfter={2000} onAction={() => wait(1500)}>
        Save
      </GlassActionButton>
    </div>
  )
}
