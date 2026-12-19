import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSlideToConfirm } from '@skylence-ai/liquidglass-react'
import { useRef, useState, type ReactNode, type SubmitEvent } from 'react'

const FIELD = 'h-10 w-full rounded-full border border-border bg-background px-4 text-ui text-foreground'

// The track is not a submit button, so it sends the form itself: `requestSubmit()` once the fields are valid, and
// a throw otherwise, which springs the thumb back. By keyboard: focus the track, then the arrow keys move the thumb
// by a tenth, End goes to the end and confirms, and Space or Enter held down pull it along until they are let go.
export function SlideFormDemo(): ReactNode {
  const form = useRef<HTMLFormElement | null>(null)
  const [status, setStatus] = useState('Nothing sent yet')
  const submit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const amount = data.get('amount')
    const to = data.get('to')
    if (typeof amount === 'string' && typeof to === 'string') setStatus(`Sent ${amount} to ${to}`)
  }
  return (
    <div className="flex min-h-72 w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-xl bg-stage p-6">
      <form ref={form} onSubmit={submit} className="flex w-full max-w-sm flex-col gap-3">
        <input name="to" required aria-label="Send to" placeholder="Send to" className={FIELD} />
        <input name="amount" required inputMode="decimal" aria-label="Amount" placeholder="Amount" className={FIELD} />
        <GlassSlideToConfirm
          shimmer={false}
          errorLabel="Fill in both fields"
          resetAfter={2500}
          onConfirm={() => {
            const element = form.current
            if (element === null) return
            if (!element.checkValidity()) {
              element.reportValidity()
              throw new Error('invalid')
            }
            element.requestSubmit()
          }}
        >
          Slide to send
        </GlassSlideToConfirm>
      </form>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {status}
      </p>
    </div>
  )
}
