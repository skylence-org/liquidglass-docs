import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassBadge } from '@skylence-ai/liquidglass-solid'
import { createSignal, type JSX, onMount } from 'solid-js'

// A plain card with one orange badge on its corner. Hover the card: the text flows faster.
export function BadgeBasicDemo(): JSX.Element {
  // The month we are in, in the visitor's language. Set after mount: a prerendered page may be months old, so
  // the server renders a fixed English month.
  const [month, setMonth] = createSignal('December')
  onMount(() => {
    setMonth(new Intl.DateTimeFormat(undefined, { month: 'long' }).format(new Date()))
  })
  return (
    <div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div class="relative w-full max-w-xs rounded-[28px] border border-neutral-950/15 p-6 dark:border-white/20">
        <p class="font-display text-2xl text-neutral-950 dark:text-white">{month()}</p>
        <p class="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          Sliders, switches and checkboxes, now in liquid glass.
        </p>
        <GlassBadge color="#ea580c" class="absolute -top-2.5 -right-2.5">
          New
        </GlassBadge>
      </div>
    </div>
  )
}
