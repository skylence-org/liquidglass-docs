<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassCounter, GlassSlider } from '@skylence-ai/liquidglass-vue'
import { ref } from 'vue'

// A readout for a slider: `follow` makes the drums turn with the thumb, and `format` writes the number as a
// percent (the value is a fraction, 0 to 1).
const volume = ref(40)
</script>

<template>
  <div class="flex min-h-48 w-full flex-col items-center justify-center gap-5 rounded-xl bg-stage p-6">
    <GlassCounter
      :value="volume / 100"
      follow
      :format="{ style: 'percent' }"
      class="text-4xl font-semibold text-foreground"
    />
    <GlassSlider label="Volume" v-model:value="volume" class="w-full max-w-sm" />
  </div>
</template>
