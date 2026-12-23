<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassActionButton } from '@skylence-ai/liquidglass-vue'
import { ref } from 'vue'

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// `@action` runs on press; its promise keeps the button pending (spinner, `pending-label`, `aria-busy`), then
// `success-label` shows with a check. Pass the function itself: the button waits for the promise it returns.
// `reset-key` takes it back to idle. `material="tinted"` takes its colour from a background class.
const run = ref(0)
const deploy = (): Promise<void> => wait(1400)
</script>

<template>
  <div class="flex min-h-[340px] w-full flex-col items-center justify-center gap-6 rounded-xl bg-stage">
    <GlassActionButton
      :reset-key="run"
      size="lg"
      material="tinted"
      class="bg-[#0a6cff] text-white"
      pending-label="Deploying"
      success-label="Deployed"
      @action="deploy"
    >
      Deploy to production
    </GlassActionButton>
    <button
      type="button"
      class="flex cursor-pointer items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      @click="run = run + 1"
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
</template>
