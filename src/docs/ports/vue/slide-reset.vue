<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassSlideToConfirm } from '@skylence-ai/liquidglass-vue'
import { ref } from 'vue'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// `pending-label` is written beside the spinner while `@confirm` runs, `success-label` beside the check once
// it resolves, and `reset-after` opens the track again that many milliseconds later.
const sent = ref(0)
const send = async (): Promise<void> => {
  await wait(1200)
  sent.value = sent.value + 1
}
</script>

<template>
  <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
    <div class="w-full max-w-sm">
      <GlassSlideToConfirm
        :shimmer="false"
        pending-label="Sending"
        success-label="Sent"
        :reset-after="2500"
        @confirm="send"
      >
        Slide to send
      </GlassSlideToConfirm>
    </div>
    <p role="status" class="h-5 text-ui text-muted-foreground">
      {{ sent === 0 ? 'Nothing sent yet' : 'Sent ' + sent + (sent === 1 ? ' time' : ' times') }}
    </p>
  </div>
</template>
