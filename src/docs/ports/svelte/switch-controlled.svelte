<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassSwitch } from '@skylence-ai/liquidglass-svelte'

  // Controlled: `bind:checked` is the state you own, and `onCheckedChange` hears a change as well.
  let wifi = $state(true)
</script>

<div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-4">
  <GlassSwitch id="wifi" bind:checked={wifi} />
  <label for="wifi" class="w-24 text-body-sm font-medium text-foreground">Wi-Fi {wifi ? 'on' : 'off'}</label>
</div>
