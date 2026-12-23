<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassBadge } from '@skylence-ai/liquidglass-svelte'

  // A `label` is text that flows through the badge, as "New ▪ New ▪ …". It is a prop and not the badge's
  // content: the glass draws it. `color` is any CSS colour, and the text is always in the page as text, so it
  // is read as it stands.
</script>

<div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
  <div class="flex flex-wrap items-center justify-center gap-4">
    <GlassBadge label="New" />
    <GlassBadge label="Beta" color="#8b5cf6" />
    <GlassBadge label="Sale" color="#ef4444" />
    <GlassBadge label="In stock" color="#16a34a" />
  </div>
</div>
