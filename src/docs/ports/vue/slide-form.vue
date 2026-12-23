<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassSlideToConfirm } from '@skylence-ai/liquidglass-vue'
import { ref, useTemplateRef } from 'vue'

const FIELD = 'h-10 w-full rounded-full border border-border bg-background px-4 text-ui text-foreground'

// The track is not a submit button, so it sends the form itself: `requestSubmit()` once the fields are valid,
// and a throw otherwise, which springs the thumb back. By keyboard: focus the track, then the arrow keys move
// the thumb by a tenth, End goes to the end and confirms, and Space or Enter held down pull it along until
// they are let go.
const form = useTemplateRef<HTMLFormElement>('form')
const status = ref('Nothing sent yet')
const submit = (event: Event): void => {
  const data = new FormData(event.currentTarget as HTMLFormElement)
  const amount = data.get('amount')
  const to = data.get('to')
  if (typeof amount === 'string' && typeof to === 'string') status.value = `Sent ${amount} to ${to}`
}
const send = (): void => {
  const element = form.value
  if (element === null) return
  if (!element.checkValidity()) {
    element.reportValidity()
    throw new Error('invalid')
  }
  element.requestSubmit()
}
</script>

<template>
  <div class="flex min-h-72 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
    <form class="flex w-full max-w-sm flex-col gap-3" @submit.prevent="submit" ref="form">
      <input name="to" required aria-label="Send to" placeholder="Send to" :class="FIELD" />
      <input name="amount" required inputmode="decimal" aria-label="Amount" placeholder="Amount" :class="FIELD" />
      <GlassSlideToConfirm :shimmer="false" error-label="Fill in both fields" :reset-after="2500" @confirm="send">
        Slide to send
      </GlassSlideToConfirm>
    </form>
    <p role="status" class="h-5 text-ui text-muted-foreground">{{ status }}</p>
  </div>
</template>
