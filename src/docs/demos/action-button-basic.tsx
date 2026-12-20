import '@skylence-ai/liquidglass-react/glass.css'
import { RotateCcwIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassActionButton, GlassButton } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// `onAction` runs on press; its promise keeps the button pending (spinner, `pendingLabel`, `aria-busy`), then `successLabel`
// shows with a check. `resetKey` takes it back to idle. `material="tinted"` takes its colour from a background class.
export function ActionButtonBasicDemo(): ReactNode {
  const [run, setRun] = useState(0)
  return (
    <DemoScene className="flex-col gap-6">
      {(scene) => (
        <>
          <GlassActionButton
            backdrop={scene}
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
          <GlassButton
            backdrop={scene}
            size="sm"
            icon={<HugeiconsIcon icon={RotateCcwIcon} />}
            iconPosition="start"
            onClick={() => {
              setRun((n) => n + 1)
            }}
          >
            Start over
          </GlassButton>
        </>
      )}
    </DemoScene>
  )
}
