<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassCheckbox } from '@skylence-ai/liquidglass-svelte'

  const COLORS: [name: string, color: string][] = [
    ['Blue', '#3291FF'],
    ['Green', '#30d158'],
    ['Orange', '#ff9f0a'],
    ['Purple', '#bf5af2'],
  ]

  // `size` is the box's side: sm 18, md 22 (the default) or lg 28 px. `shape` is `rounded` (the
  // default) or `circle`. `color` is the box while checked, a hex, rgb() or named colour (not a CSS
  // variable).
</script>

<div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 flex-col gap-8">
  <div class="flex items-center gap-6 sm:gap-10">
    <GlassCheckbox size="sm" defaultChecked aria-label="Small" />
    <GlassCheckbox size="md" defaultChecked aria-label="Medium" />
    <GlassCheckbox size="lg" defaultChecked aria-label="Large" />
  </div>
  <div class="flex items-center gap-6 sm:gap-10">
    <GlassCheckbox shape="rounded" defaultChecked aria-label="Rounded" />
    <GlassCheckbox shape="circle" defaultChecked aria-label="Circle" />
  </div>
  <div class="grid grid-cols-2 justify-items-center gap-x-10 gap-y-6 sm:grid-cols-4">
    {#each COLORS as [name, color] (name)}
      <GlassCheckbox {color} defaultChecked aria-label={name} />
    {/each}
  </div>
</div>
