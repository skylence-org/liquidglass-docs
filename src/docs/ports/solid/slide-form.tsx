import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassSlideToConfirm } from '@skylence-ai/liquidglass-solid'
import { createSignal, type JSX } from 'solid-js'

const FIELD = 'h-10 w-full rounded-full border border-border bg-background px-4 text-ui text-foreground'

// The track is not a submit button, so it sends the form itself: `requestSubmit()` once the fields are valid,
// and a throw otherwise, which springs the thumb back. By keyboard: focus the track, then the arrow keys move
// the thumb by a tenth, End goes to the end and confirms, and Space or Enter held down pull it along until
// they are let go.
export function SlideFormDemo(): JSX.Element {
  let element!: HTMLFormElement
  const [status, setStatus] = createSignal('Nothing sent yet')
  const submit: JSX.EventHandler<HTMLFormElement, SubmitEvent> = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const amount = data.get('amount')
    const to = data.get('to')
    if (typeof amount === 'string' && typeof to === 'string') setStatus(`Sent ${amount} to ${to}`)
  }
  const send = (): void => {
    if (!element.checkValidity()) {
      element.reportValidity()
      throw new Error('invalid')
    }
    element.requestSubmit()
  }
  return (
    <div class="flex min-h-72 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <form class="flex w-full max-w-sm flex-col gap-3" onSubmit={submit} ref={element}>
        <input name="to" required aria-label="Send to" placeholder="Send to" class={FIELD} />
        <input name="amount" required inputmode="decimal" aria-label="Amount" placeholder="Amount" class={FIELD} />
        <GlassSlideToConfirm shimmer={false} errorLabel="Fill in both fields" resetAfter={2500} onConfirm={send}>
          Slide to send
        </GlassSlideToConfirm>
      </form>
      <p role="status" class="h-5 text-ui text-muted-foreground">
        {status()}
      </p>
    </div>
  )
}
