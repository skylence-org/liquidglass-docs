<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassCounter, GlassSlider } from '@skylence-ai/liquidglass-svelte'

  // A readout for a slider: `follow` makes the drums turn with the thumb, and `format` writes the number as a
  // percent (the value is a fraction, 0 to 1).
  let volume = $state(40)
</script>

<div class="flex min-h-48 w-full flex-col items-center justify-center gap-5 rounded-xl bg-stage p-6">
  <GlassCounter
    value={volume / 100}
    follow
    format={{ style: 'percent' }}
    class="text-4xl font-semibold text-foreground"
  />
  <GlassSlider label="Volume" bind:value={volume} class="w-full max-w-sm" />
</div>
