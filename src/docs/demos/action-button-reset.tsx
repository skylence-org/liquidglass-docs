import '@skylence-ai/liquidglass-react/glass.css'
import { GlassActionButton } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// Without `resetAfter` a button that has succeeded stays done. Change `resetKey` and it returns to idle:
// it stays mounted, and the result of an action that is still running is dropped.
export function ActionButtonResetDemo(): ReactNode {
  const [round, setRound] = useState(0)
  return (
    <div className="flex min-h-48 w-full flex-wrap items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassActionButton pendingLabel="Sending" successLabel="Sent" resetKey={round} onAction={() => wait(1200)}>
        Send
      </GlassActionButton>
      <button
        type="button"
        onClick={() => {
          setRound(round + 1)
        }}
        className="h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background"
      >
        Reset
      </button>
    </div>
  )
}
