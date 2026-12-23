<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassActionButton } from '@skylence-ai/liquidglass-vue'
import { ref } from 'vue'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// `type="submit"` makes it the form's submit button: Enter in the field presses it, and the form's `@submit`
// runs as ever. `novalidate` leaves checking the address to you, so the button never goes pending on an
// invalid one.
const sent = ref('Nothing sent yet')
const join = (): Promise<void> => wait(1000)
const submit = (event: Event): void => {
  const email = new FormData(event.currentTarget as HTMLFormElement).get('email')
  sent.value = typeof email === 'string' && email !== '' ? `Sent ${email}` : 'Sent nothing: the field is empty'
}
</script>

<template>
  <div class="relative flex min-h-96 w-full items-center justify-center rounded-xl bg-stage max-sm:min-h-[340px]">
    <form novalidate class="flex flex-wrap items-center justify-center gap-3" @submit.prevent="submit">
      <input
        name="email"
        type="email"
        aria-label="Email"
        placeholder="you@example.com"
        class="h-12 w-56 rounded-full border border-border bg-background px-5 text-ui text-foreground"
      />
      <GlassActionButton
        type="submit"
        size="lg"
        material="tinted"
        class="bg-blue-600 text-white"
        pending-label="Joining"
        success-label="Joined"
        :reset-after="2000"
        @action="join"
      >
        Subscribe
      </GlassActionButton>
      <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">{{ sent }}</p>
    </form>
  </div>
</template>
