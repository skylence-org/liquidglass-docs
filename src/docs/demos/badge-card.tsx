import '@skylence-ai/liquidglass-react/glass.css'
import { GlassBadge } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

const ITEMS: [title: string, price: string, label: string, colour: string, tint: number][] = [
  ['Canvas bag', '$48', 'Sale', '#ef4444', 0.82],
  ['Linen shirt', '$72', 'New', '#3291ff', 0.82],
  ['Wool scarf', '$39', 'Sold out', '#71717a', 1],
]

// The colour a badge sits on shows in its tint, so `color` is all that is needed on a card. `tint` runs from 0
// to 1: how much of the colour covers the badge (0.82 by default), here full on the last one.
export function BadgeCardDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div className="flex flex-wrap items-center justify-center gap-4">
        {ITEMS.map(([title, price, label, colour, tint]) => (
          <div
            key={title}
            className="relative flex h-32 w-40 flex-col justify-end rounded-xl border border-border bg-background p-4"
          >
            <GlassBadge color={colour} tint={tint} className="absolute top-3 left-3">
              {label}
            </GlassBadge>
            <span className="text-body-sm font-medium text-foreground">{title}</span>
            <span className="text-ui text-muted-foreground">{price}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
