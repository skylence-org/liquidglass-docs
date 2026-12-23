<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassCounter, GlassTabs } from '@skylence-ai/liquidglass-vue'
import { onBeforeUnmount, onMounted, ref } from 'vue'

const DISTANCE: Record<string, number> = { day: 8.4, week: 52.1, month: 214, year: 2480 }

const OPTIONS = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
]

// Click or drag: the selection slides as a lens that bends the labels it passes. The figure rolls to its new
// value: GlassCounter turns each digit on a drum. The page owns the value (`v-model:value`).
const range = ref('week')

// On a phone under 360px the four large segments are wider than the screen: the small ones fit.
const narrow = ref(false)
let query: MediaQueryList | undefined
const measure = (): void => {
  narrow.value = query?.matches ?? false
}

onMounted(() => {
  query = matchMedia('(max-width: 359px)')
  query.addEventListener('change', measure)
  measure()
})

onBeforeUnmount(() => {
  query?.removeEventListener('change', measure)
})
</script>

<template>
  <div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
    <div class="flex flex-col items-center gap-8">
      <div class="text-center">
        <p class="text-6xl font-semibold tracking-tight text-foreground tabular-nums">
          <GlassCounter :value="DISTANCE[range] ?? 0" locales="en-US" />
          <span class="ml-1.5 text-2xl font-medium text-muted-foreground">km</span>
        </p>
        <p class="mt-2 text-sm text-muted-foreground">Distance this {{ range }}</p>
      </div>
      <GlassTabs aria-label="Range" :size="narrow ? 'sm' : 'lg'" v-model:value="range" :options="OPTIONS" />
    </div>
  </div>
</template>
