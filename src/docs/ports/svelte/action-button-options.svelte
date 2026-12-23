<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassActionButton } from '@skylence-ai/liquidglass-svelte'

  /** The backdrop: the stage's own colour. Any image or canvas of yours can take its place. */
  function paint(canvas: HTMLCanvasElement): void {
    const { width, height } = canvas.getBoundingClientRect()
    canvas.width = Math.round(width * window.devicePixelRatio)
    canvas.height = Math.round(height * window.devicePixelRatio)
    const ctx = canvas.getContext('2d')
    if (ctx === null) return
    ctx.fillStyle = getComputedStyle(canvas).backgroundColor
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  /** Paints the stage now, and again at a new size or a theme change; the glass draws again. Returns what stops it. */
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

  const wait = (ms: number): Promise<void> =>
    new Promise((resolve) => {
      setTimeout(resolve, ms)
    })

  const run = (): Promise<void> => wait(1200)

  const SIZES = [
    { size: 'sm', label: 'Small' },
    { size: 'md', label: 'Medium' },
    { size: 'lg', label: 'Large' },
  ] as const

  // `size` is `sm`, `md` (the default) or `lg`: 32, 40 or 48 px. `material="tinted"` takes its colour from a
  // background class. `disabled` is the button's own and keeps the press away.
</script>

<div
  class="relative isolate flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-stage flex-col gap-6 max-sm:min-h-[340px]"
>
  <canvas
    bind:this={scene}
    aria-hidden="true"
    class="absolute inset-0 -z-10 size-full bg-stage text-black/10 dark:text-white/10"
  ></canvas>
  <div class="flex flex-wrap items-center justify-center gap-3">
    {#each SIZES as item (item.size)}
      <GlassActionButton
        label={item.label}
        backdrop={scene}
        size={item.size}
        pendingLabel="Working"
        successLabel="Done"
        resetAfter={1500}
        onAction={run}
      />
    {/each}
  </div>
  <div class="flex flex-wrap items-center justify-center gap-3">
    <GlassActionButton
      label="Publish"
      material="tinted"
      class="bg-blue-600 text-white"
      pendingLabel="Publishing"
      successLabel="Published"
      resetAfter={1500}
      onAction={run}
    />
    <GlassActionButton label="Disabled" backdrop={scene} disabled onAction={run} />
  </div>
</div>
