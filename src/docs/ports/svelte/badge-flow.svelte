<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassBadge } from '@skylence-ai/liquidglass-svelte'

  const SPEEDS = [0.2, 0.4, 1]

  // `speed` is the loops per second at rest (0.4 by default). Point at the card the badge sits on and it
  // flows faster; under reduced motion it stands still, and the label is centred.
</script>

<div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
  <div class="flex flex-wrap items-center justify-center gap-4">
    {#each SPEEDS as speed (speed)}
      <div class="relative rounded-xl border border-border bg-background px-5 py-4 pr-24 text-ui text-foreground">
        speed {speed}
        <GlassBadge label="Pro" {speed} class="absolute top-3 right-3" />
      </div>
    {/each}
  </div>
</div>
