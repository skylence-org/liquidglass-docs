import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassSlideToConfirm } from '@skylence-ai/liquidglass-solid'
import { createSignal, type JSX } from 'solid-js'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// `pendingLabel` is written beside the spinner while `onConfirm` runs, `successLabel` beside the check once
// it resolves, and `resetAfter` opens the track again that many milliseconds later.
export function SlideResetDemo(): JSX.Element {
  const [sent, setSent] = createSignal(0)
  const send = async (): Promise<void> => {
    await wait(1200)
    setSent(sent() + 1)
  }
  return (
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div class="w-full max-w-sm">
        <GlassSlideToConfirm
          shimmer={false}
          pendingLabel="Sending"
          successLabel="Sent"
          resetAfter={2500}
          onConfirm={send}
        >
          Slide to send
        </GlassSlideToConfirm>
      </div>
      <p role="status" class="h-5 text-ui text-muted-foreground">
        {sent() === 0 ? 'Nothing sent yet' : 'Sent ' + sent() + (sent() === 1 ? ' time' : ' times')}
      </p>
    </div>
  )
}
