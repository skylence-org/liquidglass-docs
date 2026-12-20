import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassSlideToConfirm } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Drag the thumb to the end, let go past nine tenths of the way, or flick it forward past the middle: `onConfirm`
// runs once. The track stays confirmed afterwards; a new `key` builds a fresh one, which is what the button does.
export function SlideBasicDemo(): ReactNode {
  const [sent, setSent] = useState(false)
  const [round, setRound] = useState(0)
  return (
    <DemoScene className="min-h-[340px] flex-col gap-4 p-6">
      {(scene) => (
        <>
          <div className="w-full max-w-sm">
            <GlassSlideToConfirm
              key={round}
              shimmer={false}
              onConfirm={() => {
                setSent(true)
              }}
            >
              Slide to send $240
            </GlassSlideToConfirm>
          </div>
          <p role="status" className="h-5 text-ui text-muted-foreground">
            {sent ? 'Sent $240' : 'Not sent yet'}
          </p>
          <GlassButton
            backdrop={scene}
            disabled={!sent}
            onClick={() => {
              setSent(false)
              setRound(round + 1)
            }}
          >
            Start over
          </GlassButton>
        </>
      )}
    </DemoScene>
  )
}
