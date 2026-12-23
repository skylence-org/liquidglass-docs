<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassActionButton } from '@skylence-ai/liquidglass-vue'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// Left: `reset-after` goes back to idle after a success. Right: a rejected action goes back at once,
// `error-label` says so until the next press, and `@action-error` gets the error.
const add = (): Promise<void> => wait(900)
const send = async (): Promise<void> => {
  await wait(900)
  throw new Error('Offline')
}
const warn = (error: unknown): void => {
  console.warn(error)
}
</script>

<template>
  <div
    class="relative flex min-h-96 w-full items-center justify-center flex-wrap gap-x-8 gap-y-5 rounded-xl bg-stage max-sm:min-h-[340px]"
  >
    <GlassActionButton
      size="lg"
      material="tinted"
      class="bg-blue-600 text-white"
      pending-label="Adding"
      success-label="Added"
      :reset-after="2400"
      @action="add"
    >
      <template #icon>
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
      </template>
      Add to cart
    </GlassActionButton>
    <GlassActionButton
      size="lg"
      material="tinted"
      class="bg-rose-600 text-white"
      pending-label="Sending"
      error-label="Not sent, retry"
      @action="send"
      @action-error="warn"
    >
      Send (fails)
    </GlassActionButton>
  </div>
</template>
