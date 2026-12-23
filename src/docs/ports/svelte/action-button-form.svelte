<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassActionButton } from '@skylence-ai/liquidglass-svelte'

  const wait = (ms: number): Promise<void> =>
    new Promise((resolve) => {
      setTimeout(resolve, ms)
    })

  // `type="submit"` makes it the form's submit button: Enter in the field presses it, and the form's
  // `onsubmit` runs as ever. `novalidate` leaves checking the address to you, so the button never goes
  // pending on an invalid one.
  let sent = $state('Nothing sent yet')
  const join = (): Promise<void> => wait(1000)
  const submit = (event: SubmitEvent & { currentTarget: HTMLFormElement }): void => {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email')
    sent = typeof email === 'string' && email !== '' ? `Sent ${email}` : 'Sent nothing: the field is empty'
  }
</script>

<div class="relative flex min-h-96 w-full items-center justify-center rounded-xl bg-stage max-sm:min-h-[340px]">
  <form novalidate class="flex flex-wrap items-center justify-center gap-3" onsubmit={submit}>
    <input
      name="email"
      type="email"
      aria-label="Email"
      placeholder="you@example.com"
      class="h-12 w-56 rounded-full border border-border bg-background px-5 text-ui text-foreground"
    />
    <GlassActionButton
      label="Subscribe"
      type="submit"
      size="lg"
      material="tinted"
      class="bg-blue-600 text-white"
      pendingLabel="Joining"
      successLabel="Joined"
      resetAfter={2000}
      onAction={join}
    />
    <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">{sent}</p>
  </form>
</div>
