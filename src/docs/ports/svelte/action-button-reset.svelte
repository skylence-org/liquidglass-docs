<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassActionButton } from '@skylence-ai/liquidglass-svelte'

  const wait = (ms: number): Promise<void> =>
    new Promise((resolve) => {
      setTimeout(resolve, ms)
    })

  // Left: `resetAfter` goes back to idle after a success. Right: a rejected action goes back at once,
  // `errorLabel` says so until the next press, and `onActionError` gets the error.
  const add = (): Promise<void> => wait(900)
  const send = async (): Promise<void> => {
    await wait(900)
    throw new Error('Offline')
  }
  const warn = (error: unknown): void => {
    console.warn(error)
  }
</script>

<div
  class="relative flex min-h-96 w-full items-center justify-center flex-wrap gap-x-8 gap-y-5 rounded-xl bg-stage max-sm:min-h-[340px]"
>
  <GlassActionButton
    label="Add to cart"
    size="lg"
    material="tinted"
    class="bg-blue-600 text-white"
    pendingLabel="Adding"
    successLabel="Added"
    resetAfter={2400}
    onAction={add}
  >
    {#snippet icon()}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M12 4v16M4 12h16" />
      </svg>
    {/snippet}
  </GlassActionButton>
  <GlassActionButton
    label="Send (fails)"
    size="lg"
    material="tinted"
    class="bg-rose-600 text-white"
    pendingLabel="Sending"
    errorLabel="Not sent, retry"
    onAction={send}
    onActionError={warn}
  />
</div>
