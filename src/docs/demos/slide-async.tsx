import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSlideToConfirm } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

// A promise from `onConfirm` keeps the track pending until it settles. When it rejects the thumb springs back,
// `errorLabel` replaces the instruction until the next slide, and `onConfirmError` hears the error.
export function SlideAsyncDemo(): ReactNode {
  const [fail, setFail] = useState(true)
  const [status, setStatus] = useState('Ready')
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-xl bg-stage p-6">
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
      <button
        type="button"
        onClick={() => {
          setFail(!fail)
        }}
        className={BUTTON}
      >
        {fail ? 'The next payment fails' : 'The next payment succeeds'}
      </button>
    </div>
  )
}
