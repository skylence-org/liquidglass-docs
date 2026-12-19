import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSlideToConfirm } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

// `disabled` takes the thumb out of reach: it cannot be dragged or focused, and the track reads as disabled.
export function SlideDisabledDemo(): ReactNode {
  const [locked, setLocked] = useState(true)
  const [armed, setArmed] = useState(false)
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-xl bg-stage p-6">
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
      <button
        type="button"
        onClick={() => {
          setLocked(!locked)
        }}
        className={BUTTON}
      >
        {locked ? 'Unlock' : 'Lock'}
      </button>
    </div>
  )
}
