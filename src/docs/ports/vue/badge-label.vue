<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassBadge } from '@skylence-ai/liquidglass-vue'

// A `label` is text that flows through the badge, as "New ▪ New ▪ …". The label is the default slot, or
// `label`. `color` is any CSS colour, and the text is always in the page as text, so it is read as it stands.
</script>

<template>
  <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
    <div class="flex flex-wrap items-center justify-center gap-4">
      <GlassBadge>New</GlassBadge>
      <GlassBadge color="#8b5cf6">Beta</GlassBadge>
      <GlassBadge color="#ef4444" label="Sale" />
      <GlassBadge color="#16a34a">In stock</GlassBadge>
    </div>
  </div>
</template>
