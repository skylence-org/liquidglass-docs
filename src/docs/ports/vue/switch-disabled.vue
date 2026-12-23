<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassSwitch } from '@skylence-ai/liquidglass-vue'

// `disabled` goes to the input: no focus, no toggling, and the glass does not light.
</script>

<template>
  <div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-10">
    <GlassSwitch disabled aria-label="Disabled, off" />
    <GlassSwitch disabled default-checked aria-label="Disabled, on" />
  </div>
</template>
