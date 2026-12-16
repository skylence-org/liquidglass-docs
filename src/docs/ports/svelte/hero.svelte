<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { Glass } from '@skylence-ai/liquidglass-svelte'

  let photo = $state<HTMLImageElement | null>(null)
</script>

<div class="relative">
  <img bind:this={photo} src="/hero.jpg" alt="" />
  <Glass backdrop={photo} class="absolute inset-x-6 bottom-6 rounded-3xl p-6">
    Glass over the photo.
  </Glass>
</div>
