<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassSlideToConfirm } from '@skylence-ai/liquidglass-svelte'

  const FIELD = 'h-10 w-full rounded-full border border-border bg-background px-4 text-ui text-foreground'

  // The track is not a submit button, so it sends the form itself: `requestSubmit()` once the fields are
  // valid, and a throw otherwise, which springs the thumb back. By keyboard: focus the track, then the arrow
  // keys move the thumb by a tenth, End goes to the end and confirms, and Space or Enter held down pull it
  // along until they are let go.
  let element = $state<HTMLFormElement | null>(null)
  let status = $state('Nothing sent yet')
  const submit = (event: SubmitEvent & { currentTarget: HTMLFormElement }): void => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const amount = data.get('amount')
    const to = data.get('to')
    if (typeof amount === 'string' && typeof to === 'string') status = `Sent ${amount} to ${to}`
  }
  const send = (): void => {
    if (element === null) return
    if (!element.checkValidity()) {
      element.reportValidity()
      throw new Error('invalid')
    }
    element.requestSubmit()
  }
</script>

<div class="flex min-h-72 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
  <form class="flex w-full max-w-sm flex-col gap-3" onsubmit={submit} bind:this={element}>
    <input name="to" required aria-label="Send to" placeholder="Send to" class={FIELD} />
    <input name="amount" required inputmode="decimal" aria-label="Amount" placeholder="Amount" class={FIELD} />
    <GlassSlideToConfirm
      label="Slide to send"
      shimmer={false}
      errorLabel="Fill in both fields"
      resetAfter={2500}
      onConfirm={send}
    />
  </form>
  <p role="status" class="h-5 text-ui text-muted-foreground">{status}</p>
</div>
