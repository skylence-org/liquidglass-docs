import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassActionButton } from '@skylence-ai/liquidglass-solid'
import { createSignal, type JSX } from 'solid-js'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// `onAction` runs on press; its promise keeps the button pending (spinner, `pendingLabel`, `aria-busy`), then
// `successLabel` shows with a check. `resetKey` takes it back to idle. `material="tinted"` takes its colour
// from a background class.
export function ActionButtonBasicDemo(): JSX.Element {
  const [run, setRun] = createSignal(0)
  const deploy = (): Promise<void> => wait(1400)
  return (
    <div class="flex min-h-[340px] w-full flex-col items-center justify-center gap-6 rounded-xl bg-stage">
      <GlassActionButton
        resetKey={run()}
        size="lg"
        material="tinted"
        class="bg-[#0a6cff] text-white"
        pendingLabel="Deploying"
        successLabel="Deployed"
        onAction={deploy}
      >
        Deploy to production
      </GlassActionButton>
      <button
        type="button"
        class="flex cursor-pointer items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        onClick={() => setRun(run() + 1)}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          class="size-3.5"
        >
          <path d="M4 3v5h5M4.6 8a9 9 0 1 1-1 6.5" />
        </svg>
        Start over
      </button>
    </div>
  )
}
