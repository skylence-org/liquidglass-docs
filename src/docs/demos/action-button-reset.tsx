import '@skylence-ai/liquidglass-react/glass.css'
import { Add01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassActionButton } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Left: `resetAfter` goes back to idle after a success. Right: a rejected action goes back at once, `errorLabel` says
// so until the next press, and `onActionError` gets the error.
export function ActionButtonResetDemo(): ReactNode {
  return (
    <DemoScene grid={false} className="flex-wrap gap-x-8 gap-y-5">
      {() => (
        <>
          <GlassActionButton
            size="lg"
            material="tinted"
            className="bg-blue-600 text-white"
            icon={<HugeiconsIcon icon={Add01Icon} />}
            pendingLabel="Adding"
            successLabel="Added"
            resetAfter={2400}
            onAction={() => wait(900)}
          >
            Add to cart
          </GlassActionButton>
          <GlassActionButton
            size="lg"
            material="tinted"
            className="bg-rose-600 text-white"
            pendingLabel="Sending"
            errorLabel="Not sent, retry"
            onAction={() =>
              wait(900).then(() => {
                throw new Error('Offline')
              })
            }
            onActionError={(error) => {
              console.warn(error)
            }}
          >
            Send (fails)
          </GlassActionButton>
        </>
      )}
    </DemoScene>
  )
}
