<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupText } from '@skylence-ai/liquidglass-svelte'

  const COLS = 13
  const ROWS = 7
  const CELL = 40

  /** 1 around the middle of the grid, falling to 0 at its edge. */
  const fade = (col: number, row: number): number => {
    const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
    return Math.min(1, Math.max(0, (1 - distance) / 0.45))
  }

  /**
   * The backdrop: the stage's own colour and a fine grid in the middle of it, each cell drawing its top and left
   * line, fainter towards the edge. Colours come from the stage, so the grid follows the theme. Any image or
   * canvas of yours can take its place.
   */
  function paint(canvas: HTMLCanvasElement): void {
    const dpr = window.devicePixelRatio
    const { width, height } = canvas.getBoundingClientRect()
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    const ctx = canvas.getContext('2d')
    if (ctx === null) return
    const style = getComputedStyle(canvas)
    ctx.scale(dpr, dpr)
    ctx.fillStyle = style.backgroundColor
    ctx.fillRect(0, 0, width, height)
    const left = Math.round((width - COLS * CELL) / 2)
    const top = Math.round((height - ROWS * CELL) / 2)
    for (let i = 0; i < COLS * ROWS; i++) {
      const col = i % COLS
      const row = Math.floor(i / COLS)
      ctx.globalAlpha = fade(col, row)
      ctx.fillStyle = style.color
      ctx.fillRect(left + col * CELL, top + row * CELL, CELL, 1)
      ctx.fillRect(left + col * CELL, top + row * CELL, 1, CELL)
    }
  }

  /** Paints the grid now, and again at a new size or a theme change; the glass draws again. Returns what stops it. */
  function keepPainted(canvas: HTMLCanvasElement): () => void {
    const repaint = (): void => {
      paint(canvas)
    }
    repaint()
    const resize = new ResizeObserver(repaint)
    resize.observe(canvas)
    const theme = new MutationObserver(repaint)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => {
      resize.disconnect()
      theme.disconnect()
    }
  }

  let scene = $state<HTMLCanvasElement | null>(null)
  $effect(() => (scene === null ? undefined : keepPainted(scene)))

  // A group that holds groups has no body of its own: each inner group is a body of glass, the outer one the
  // toolbar. `frame` says so before any script has run, for the markup of a server.
  let track = $state(1)
  let playing = $state(false)
</script>

<div
  class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage max-sm:min-h-[340px]"
>
  <canvas
    bind:this={scene}
    aria-hidden="true"
    class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
  ></canvas>
  <GlassButtonGroup aria-label="Player" frame>
    <GlassButtonGroup>
      <GlassButtonGroupItem aria-label="Previous track" disabled={track <= 1} onclick={() => (track = track - 1)}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M20 5v14L8 12ZM4 5v14" />
        </svg>
      </GlassButtonGroupItem>
      <GlassButtonGroupItem aria-label="Next track" disabled={track >= 5} onclick={() => (track = track + 1)}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M4 5v14l12-7ZM20 5v14" />
        </svg>
      </GlassButtonGroupItem>
    </GlassButtonGroup>
    <GlassButtonGroup>
      <GlassButtonGroupItem aria-label={playing ? 'Pause' : 'Play'} onclick={() => (playing = !playing)}>
        {#if playing}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M8 4v16M16 4v16" />
          </svg>
        {:else}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M6 4v16l13-8Z" />
          </svg>
        {/if}
      </GlassButtonGroupItem>
      <GlassButtonGroupText>Track {track} of 5</GlassButtonGroupText>
    </GlassButtonGroup>
  </GlassButtonGroup>
  <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">{playing ? 'Playing' : 'Paused'}</p>
</div>
