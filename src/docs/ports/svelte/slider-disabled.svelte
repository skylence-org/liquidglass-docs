<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassSlider } from '@skylence-ai/liquidglass-svelte'

  // `disabled` goes to the input: no focus, no dragging, and the track is dimmed.
</script>

<div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
  <GlassSlider label="Volume" showValue disabled defaultValue={60} class="w-full max-w-sm" />
</div>
