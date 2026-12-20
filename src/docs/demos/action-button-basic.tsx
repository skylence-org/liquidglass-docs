import '@skylence-ai/liquidglass-react/glass.css'
import { RotateCcwIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassActionButton } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `onAction` runs on press; its promise keeps the button pending (spinner, `pendingLabel`, `aria-busy`), then `successLabel`
// shows with a check. `resetKey` takes it back to idle. `material="tinted"` takes its colour from a background class.
export function ActionButtonBasicDemo(): ReactNode {
  const [run, setRun] = useState(0)
  return (
    <DemoScene grid={false} className="min-h-[340px] flex-col gap-6">
      {() => (
        <>
          <GlassActionButton
            resetKey={run}
            size="lg"
            material="tinted"
            className="bg-[#0a6cff] text-white"
            pendingLabel="Deploying"
            successLabel="Deployed"
            onAction={() => wait(1400)}
          >
            Deploy to production
          </GlassActionButton>
          <button
            type="button"
            onClick={() => {
              setRun((n) => n + 1)
            }}
            className="flex cursor-pointer items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <HugeiconsIcon icon={RotateCcwIcon} className="size-3.5" />
            Start over
          </button>
        </>
      )}
    </DemoScene>
  )
}
