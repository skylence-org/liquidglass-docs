<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassSwitch } from '@skylence-ai/liquidglass-svelte'

  const COLORS = ['#3291FF', '#30d158', '#ff9f0a', '#bf5af2']

  // `size` is the track's height: sm 22, md 28 (the default) or lg 36 px. `color` is the track
  // while on, a hex, rgb() or named colour (not a CSS variable).
</script>

<div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 flex-col gap-8">
  <div class="flex items-center gap-6 sm:gap-10">
    <GlassSwitch size="sm" defaultChecked aria-label="Small" />
    <GlassSwitch size="md" defaultChecked aria-label="Medium" />
    <GlassSwitch size="lg" defaultChecked aria-label="Large" />
  </div>
  <div class="grid grid-cols-2 justify-items-center gap-x-10 gap-y-6 sm:grid-cols-4">
    {#each COLORS as color (color)}
      <GlassSwitch {color} defaultChecked aria-label={color} />
    {/each}
  </div>
</div>
