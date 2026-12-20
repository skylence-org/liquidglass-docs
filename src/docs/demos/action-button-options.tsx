import '@skylence-ai/liquidglass-react/glass.css'
import { GlassActionButton } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

const run = (): Promise<void> => wait(1200)

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `size` is `sm`, `md` (the default) or `lg`: 32, 40 or 48 px. `material="tinted"` takes its colour from a background
// class. `disabled` is the button's own and keeps the press away.
export function ActionButtonOptionsDemo(): ReactNode {
  return (
    <DemoScene grid={false} className="flex-col gap-6">
      {(scene) => (
        <>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {(['sm', 'md', 'lg'] as const).map((size) => (
              <GlassActionButton
                key={size}
                backdrop={scene}
                size={size}
                pendingLabel="Working"
                successLabel="Done"
                resetAfter={1500}
                onAction={run}
              >
                {size === 'sm' ? 'Small' : size === 'md' ? 'Medium' : 'Large'}
              </GlassActionButton>
            ))}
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
            <GlassActionButton backdrop={scene} disabled onAction={run}>
              Disabled
            </GlassActionButton>
          </div>
        </>
      )}
    </DemoScene>
  )
}
