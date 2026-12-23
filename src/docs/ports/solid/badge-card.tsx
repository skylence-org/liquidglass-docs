import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassBadge } from '@skylence-ai/liquidglass-solid'
import { For, type JSX } from 'solid-js'

const ITEMS: [title: string, price: string, label: string, colour: string, tint: number][] = [
  ['Canvas bag', '$48', 'Sale', '#ef4444', 0.82],
  ['Linen shirt', '$72', 'New', '#3291ff', 0.82],
  ['Wool scarf', '$39', 'Sold out', '#71717a', 1],
]

// The colour a badge sits on shows in its tint, so `color` is all that is needed on a card. `tint` runs from
// 0 to 1: how much of the colour covers the badge (0.82 by default), here full on the last one.
export function BadgeCardDemo(): JSX.Element {
  return (
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div class="flex flex-wrap items-center justify-center gap-4">
        <For each={ITEMS}>
          {([title, price, label, colour, tint]) => (
            <div class="relative flex h-32 w-40 flex-col justify-end rounded-xl border border-border bg-background p-4">
              <GlassBadge color={colour} tint={tint} class="absolute top-3 left-3">
                {label}
              </GlassBadge>
              <span class="text-body-sm font-medium text-foreground">{title}</span>
              <span class="text-ui text-muted-foreground">{price}</span>
            </div>
          )}
        </For>
      </div>
    </div>
  )
}
