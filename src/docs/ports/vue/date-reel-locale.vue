<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassDateReel } from '@skylence-ai/liquidglass-vue'

// `locale` sets the language of the month names and the order of the reels, `hour-cycle` a 12 or 24 hour
// clock (the locale's by default), and `minute-step` the minutes between two entries: 1, 5, 10, 15 or 30.
// `mode="time"` is the time alone.
</script>

<template>
  <div class="flex min-h-[822px] w-full flex-col items-center justify-center gap-6 rounded-xl bg-stage p-6">
    <GlassDateReel aria-label="Start, in German" locale="de" :hour-cycle="24" default-value="2026-12-19T09:30" />
    <GlassDateReel
      aria-label="Start, in American English"
      locale="en-US"
      :hour-cycle="12"
      default-value="2026-12-19T09:30"
    />
    <GlassDateReel aria-label="Alarm, every 15 minutes" mode="time" :minute-step="15" default-value="07:45" />
  </div>
</template>
