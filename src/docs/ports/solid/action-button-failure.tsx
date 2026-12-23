import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassActionButton } from '@skylence-ai/liquidglass-solid'
import { createSignal, type JSX } from 'solid-js'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// A rejected promise, or an `onAction` that throws, is a failure: idle again, `errorLabel` for its label
// until the next press, and `onActionError` gets the error. The first press fails and the second succeeds.
export function ActionButtonFailureDemo(): JSX.Element {
  const [message, setMessage] = createSignal('Press it')
  let presses = 0
  const upload = async (): Promise<void> => {
    presses += 1
    await wait(1000)
    if (presses % 2 === 1) throw new Error('The connection dropped')
    setMessage('Uploaded')
  }
  const failed = (error: unknown): void => {
    setMessage(error instanceof Error ? error.message : 'Failed')
  }
  return (
    <div class="relative flex min-h-96 w-full items-center justify-center rounded-xl bg-stage max-sm:min-h-[340px]">
      <GlassActionButton
        size="lg"
        material="tinted"
        class="bg-rose-600 text-white"
        pendingLabel="Uploading"
        successLabel="Uploaded"
        errorLabel="Try again"
        resetAfter={2000}
        onAction={upload}
        onActionError={failed}
      >
        Upload
      </GlassActionButton>
      <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">
        {message()}
      </p>
    </div>
  )
}
