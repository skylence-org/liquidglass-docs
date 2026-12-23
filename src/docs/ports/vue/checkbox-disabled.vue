<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassCheckbox } from '@skylence-ai/liquidglass-vue'

// `disabled` goes to the input: no focus, no toggling, and a press does not light the glass. A disabled
// `<fieldset>` disables every checkbox inside it the same way.
</script>

<template>
  <div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 flex-col gap-8">
    <div class="flex items-center gap-10">
      <GlassCheckbox disabled aria-label="Disabled, unchecked" />
      <GlassCheckbox disabled default-checked aria-label="Disabled, checked" />
    </div>
    <fieldset disabled class="flex items-center gap-10 border-0 p-0">
      <legend class="sr-only">Disabled fieldset</legend>
      <GlassCheckbox aria-label="In a disabled fieldset, unchecked" />
      <GlassCheckbox default-checked aria-label="In a disabled fieldset, checked" />
    </fieldset>
  </div>
</template>
