<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassTabs } from '@skylence-ai/liquidglass-vue'
import { ref } from 'vue'

const OPTIONS = [
  { value: 'overview', label: 'Overview' },
  { value: 'activity', label: 'Activity' },
  { value: 'settings', label: 'Settings' },
]

// Tabs of their own: `default-value` picks the first one, `@value-change` hears each choice. A click, the
// left and right arrows, Home and End all move the glass lens.
const chosen = ref('overview')
</script>

<template>
  <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
    <GlassTabs
      aria-label="Project"
      :options="OPTIONS"
      default-value="overview"
      @value-change="(value) => (chosen = value)"
    />
    <p role="status" class="h-5 text-ui text-muted-foreground">Chosen: {{ chosen }}</p>
  </div>
</template>
