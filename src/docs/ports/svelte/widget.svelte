<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassCard } from '@skylence-ai/liquidglass-svelte'

  let photo = $state<HTMLImageElement | null>(null)
</script>

<div class="relative">
  <img bind:this={photo} src="/wallpaper.jpg" alt="" />
  <GlassCard backdrop={photo} class="absolute bottom-6 left-6 w-64 p-5">
    <p class="font-semibold">Wednesday</p>
    <p class="text-sm opacity-60">Design review · 10:00</p>
  </GlassCard>
</div>
