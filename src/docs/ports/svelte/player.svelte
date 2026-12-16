<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassButton } from '@skylence-ai/liquidglass-svelte'

  let { onplay }: { onplay: () => void } = $props()
  let cover = $state<HTMLImageElement | null>(null)
</script>

<div class="relative">
  <img bind:this={cover} src="/cover.jpg" alt="" />
  <GlassButton
    backdrop={cover}
    size="xl"
    iconPosition="start"
    onclick={onplay}
    class="absolute bottom-6 left-6"
  >
    {#snippet icon()}
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7 4.5v15L20 12Z" />
      </svg>
    {/snippet}
    Play
  </GlassButton>
</div>
