import { afterNextRender, ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { GlassBadge } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

// A plain card with one orange badge on its corner. Hover the card: the text flows faster.
@Component({
  selector: 'app-badge-basic',
  imports: [GlassBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div class="relative w-full max-w-xs rounded-[28px] border border-neutral-950/15 p-6 dark:border-white/20">
        <p class="font-display text-2xl text-neutral-950 dark:text-white">{{ month() }}</p>
        <p class="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          Sliders, switches and checkboxes, now in liquid glass.
        </p>
        <span lgGlassBadge label="New" color="#ea580c" class="absolute -top-2.5 -right-2.5"></span>
      </div>
    </div>
  `,
})
export class BadgeBasicDemo {
  // The month we are in, in the visitor's language. Set after mount: a prerendered page may be months old, so
  // the server renders a fixed English month.
  readonly month = signal('December')

  constructor() {
    afterNextRender(() => {
      this.month.set(new Intl.DateTimeFormat(undefined, { month: 'long' }).format(new Date()))
    })
  }
}
