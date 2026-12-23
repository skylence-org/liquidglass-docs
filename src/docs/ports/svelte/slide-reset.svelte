<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassSlideToConfirm } from '@skylence-ai/liquidglass-svelte'

  const wait = (ms: number): Promise<void> =>
    new Promise((resolve) => {
      setTimeout(resolve, ms)
    })

  // `pendingLabel` is written beside the spinner while `onConfirm` runs, `successLabel` beside the check once
  // it resolves, and `resetAfter` opens the track again that many milliseconds later.
  let sent = $state(0)
  const send = async (): Promise<void> => {
    await wait(1200)
    sent = sent + 1
  }
</script>

<div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
  <div class="w-full max-w-sm">
    <GlassSlideToConfirm
      label="Slide to send"
      shimmer={false}
      pendingLabel="Sending"
      successLabel="Sent"
      resetAfter={2500}
      onConfirm={send}
    />
  </div>
  <p role="status" class="h-5 text-ui text-muted-foreground">
    {sent === 0 ? 'Nothing sent yet' : 'Sent ' + sent + (sent === 1 ? ' time' : ' times')}
  </p>
</div>
