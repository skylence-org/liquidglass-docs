import { ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { GlassDateReel } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

// `mode="date"` leaves out the time. `min` and `max` are the earliest and the latest value, and they also set
// where the year reel begins and ends (it runs from 100 years back to 20 years ahead otherwise): the reels
// stop at them.
@Component({
  selector: 'app-date-reel-limits',
  imports: [GlassDateReel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-[326px] w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div
        lgGlassDateReel
        aria-label="Delivery date"
        mode="date"
        min="2026-03-01"
        max="2026-12-31"
        [(value)]="value"
      ></div>
      <p role="status" class="h-5 text-ui text-muted-foreground">{{ value() }}, between 2026-03-01 and 2026-12-31</p>
    </div>
  `,
})
export class DateReelLimitsDemo {
  readonly value = signal('2026-12-19')
}
