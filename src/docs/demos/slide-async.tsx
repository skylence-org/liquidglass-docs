import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassSlideToConfirm } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// A promise from `onConfirm` keeps the track pending until it settles. When it rejects the thumb springs back,
// `errorLabel` replaces the instruction until the next slide, and `onConfirmError` hears the error.
export function SlideAsyncDemo(): ReactNode {
  const [fail, setFail] = useState(true)
  const [status, setStatus] = useState('Ready')
  return (
    <DemoScene className="flex-col gap-4 p-6">
      {(scene) => (
        <>
          <div className="w-full max-w-sm">
            <GlassSlideToConfirm
              shimmer={false}
              pendingLabel="Paying"
              successLabel="Paid"
              errorLabel="Payment failed, slide to retry"
              resetAfter={2000}
              onConfirm={async () => {
                setStatus('Waiting for the bank')
                await new Promise((resolve) => {
                  setTimeout(resolve, 1000)
                })
                if (fail) throw new Error('declined')
                setStatus('Paid')
              }}
              onConfirmError={(error) => {
                setStatus(`Failed: ${error instanceof Error ? error.message : 'unknown'}`)
              }}
            >
              Slide to pay $18
            </GlassSlideToConfirm>
          </div>
          <p role="status" className="h-5 text-ui text-muted-foreground">
            {status}
          </p>
          <GlassButton
            backdrop={scene}
            onClick={() => {
              setFail(!fail)
            }}
          >
            {fail ? 'The next payment fails' : 'The next payment succeeds'}
          </GlassButton>
        </>
      )}
    </DemoScene>
  )
}
