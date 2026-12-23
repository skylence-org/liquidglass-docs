import { ChangeDetectionStrategy, Component } from '@angular/core'
import { GlassBadge } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const ITEMS = [
  { title: 'Canvas bag', price: '$48', label: 'Sale', colour: '#ef4444', tint: 0.82 },
  { title: 'Linen shirt', price: '$72', label: 'New', colour: '#3291ff', tint: 0.82 },
  { title: 'Wool scarf', price: '$39', label: 'Sold out', colour: '#71717a', tint: 1 },
]

// The colour a badge sits on shows in its tint, so `color` is all that is needed on a card. `tint` runs from
// 0 to 1: how much of the colour covers the badge (0.82 by default), here full on the last one.
@Component({
  selector: 'app-badge-card',
  imports: [GlassBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div class="flex flex-wrap items-center justify-center gap-4">
        @for (item of items; track item.title) {
          <div class="relative flex h-32 w-40 flex-col justify-end rounded-xl border border-border bg-background p-4">
            <span
              lgGlassBadge
              [label]="item.label"
              [color]="item.colour"
              [tint]="item.tint"
              class="absolute top-3 left-3"
            ></span>
            <span class="text-body-sm font-medium text-foreground">{{ item.title }}</span>
            <span class="text-ui text-muted-foreground">{{ item.price }}</span>
          </div>
        }
      </div>
    </div>
  `,
})
export class BadgeCardDemo {
  readonly items = ITEMS
}
