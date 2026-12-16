<script lang="ts">
  import { glass } from '@skylence-ai/liquidglass-svelte'
</script>

<a
  href="/docs"
  data-glass
  data-glass-button
  data-glass-size="lg"
  data-glass-material="tinted"
  class="bg-violet-600 text-white"
  {@attach glass({ material: 'tinted', interactive: true, pull: true })}
>
  Read the docs
</a>
