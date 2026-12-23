<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassActionButton } from '@skylence-ai/liquidglass-vue'
import { ref } from 'vue'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// A rejected promise, or an `@action` that throws, is a failure: idle again, `error-label` for its label
// until the next press, and `@action-error` gets the error. The first press fails and the second succeeds.
const message = ref('Press it')
let presses = 0
const upload = async (): Promise<void> => {
  presses += 1
  await wait(1000)
  if (presses % 2 === 1) throw new Error('The connection dropped')
  message.value = 'Uploaded'
}
const failed = (error: unknown): void => {
  message.value = error instanceof Error ? error.message : 'Failed'
}
</script>

<template>
  <div class="relative flex min-h-96 w-full items-center justify-center rounded-xl bg-stage max-sm:min-h-[340px]">
    <GlassActionButton
      size="lg"
      material="tinted"
      class="bg-rose-600 text-white"
      pending-label="Uploading"
      success-label="Uploaded"
      error-label="Try again"
      :reset-after="2000"
      @action="upload"
      @action-error="failed"
    >
      Upload
    </GlassActionButton>
    <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">{{ message }}</p>
  </div>
</template>
