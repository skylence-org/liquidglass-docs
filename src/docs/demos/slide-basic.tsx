import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSlideToConfirm } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

// Drag the thumb to the end, let go past nine tenths of the way, or flick it forward past the middle: `onConfirm`
// runs once. The track stays confirmed afterwards; a new `key` builds a fresh one, which is what the button does.
export function SlideBasicDemo(): ReactNode {
  const [sent, setSent] = useState(false)
  const [round, setRound] = useState(0)
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-xl bg-stage p-6">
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
      <button
        type="button"
        disabled={!sent}
        onClick={() => {
          setSent(false)
          setRound(round + 1)
        }}
        className={BUTTON}
      >
        Start over
      </button>
    </div>
  )
}
