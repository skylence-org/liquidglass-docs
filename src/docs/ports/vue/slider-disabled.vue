<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassSlider } from '@skylence-ai/liquidglass-vue'

// `disabled` goes to the input: no focus, no dragging, and the track is dimmed.
</script>

<template>
  <div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
    <GlassSlider label="Volume" show-value disabled :default-value="60" class="w-full max-w-sm" />
  </div>
</template>
