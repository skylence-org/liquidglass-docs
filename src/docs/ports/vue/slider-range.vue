<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassSlider } from '@skylence-ai/liquidglass-vue'

// `min`, `max` and `step` are the input's own. The value is always a multiple of `step` from `min`,
// and `min` can be negative.
</script>

<template>
  <div class="flex min-h-48 w-full flex-col items-center justify-center gap-6 rounded-xl bg-stage p-6">
    <GlassSlider label="0 to 100" show-value :default-value="50" class="w-full max-w-sm" />
    <GlassSlider
      label="-50 to 50, step 10"
      show-value
      :min="-50"
      :max="50"
      :step="10"
      :default-value="-20"
      class="w-full max-w-sm"
    />
    <GlassSlider
      label="0 to 1, step 0.1"
      show-value
      :min="0"
      :max="1"
      :step="0.1"
      :default-value="0.3"
      class="w-full max-w-sm"
    />
  </div>
</template>
