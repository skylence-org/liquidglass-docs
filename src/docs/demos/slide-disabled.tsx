import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassSlideToConfirm } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `disabled` takes the thumb out of reach: it cannot be dragged or focused, and the track reads as disabled.
export function SlideDisabledDemo(): ReactNode {
  const [locked, setLocked] = useState(true)
  const [armed, setArmed] = useState(false)
  return (
    <DemoScene className="flex-col gap-4 p-6">
      {(scene) => (
        <>
          <div className="w-full max-w-sm">
            <GlassSlideToConfirm
              shimmer={false}
              disabled={locked}
              onConfirm={() => {
                setArmed(true)
              }}
            >
              Slide to arm
            </GlassSlideToConfirm>
          </div>
          <p role="status" className="h-5 text-ui text-muted-foreground">
            {locked ? 'Locked: the thumb cannot be moved' : armed ? 'Armed' : 'Unlocked: slide to arm'}
          </p>
          <GlassButton
            backdrop={scene}
            onClick={() => {
              setLocked(!locked)
            }}
          >
            {locked ? 'Unlock' : 'Lock'}
          </GlassButton>
        </>
      )}
    </DemoScene>
  )
}
