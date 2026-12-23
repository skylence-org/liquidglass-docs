<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassCheckbox } from '@skylence-ai/liquidglass-svelte'

  // Controlled: `bind:checked` keeps the state in a variable of yours.
  let news = $state(true)
</script>

<div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-3">
  <GlassCheckbox id="news" bind:checked={news} />
  <label for="news" class="w-40 text-body-sm font-medium text-foreground">Newsletter {news ? 'on' : 'off'}</label>
</div>
