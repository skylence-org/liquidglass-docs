import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSlideToConfirm } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// `pendingLabel` is written beside the spinner while `onConfirm` runs, `successLabel` beside the check once it
// resolves, and `resetAfter` opens the track again that many milliseconds later.
export function SlideResetDemo(): ReactNode {
  const [sent, setSent] = useState(0)
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-xl bg-stage p-6">
      <div className="w-full max-w-sm">
        <GlassSlideToConfirm
          shimmer={false}
          pendingLabel="Sending"
          successLabel="Sent"
          resetAfter={2500}
          onConfirm={async () => {
            await new Promise((resolve) => {
              setTimeout(resolve, 1200)
            })
            setSent((count) => count + 1)
          }}
        >
          Slide to send
        </GlassSlideToConfirm>
      </div>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {sent === 0 ? 'Nothing sent yet' : `Sent ${sent} ${sent === 1 ? 'time' : 'times'}`}
      </p>
    </div>
  )
}
