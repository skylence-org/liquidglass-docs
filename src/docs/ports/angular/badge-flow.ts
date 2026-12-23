import { ChangeDetectionStrategy, Component } from '@angular/core'
import { GlassBadge } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const SPEEDS = [0.2, 0.4, 1]

// `speed` is the loops per second at rest (0.4 by default). Point at the card the badge sits on and it
// flows faster; under reduced motion it stands still, and the label is centred.
@Component({
  selector: 'app-badge-flow',
  imports: [GlassBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div class="flex flex-wrap items-center justify-center gap-4">
        @for (speed of speeds; track speed) {
          <div class="relative rounded-xl border border-border bg-background px-5 py-4 pr-24 text-ui text-foreground">
            speed {{ speed }}
            <span lgGlassBadge label="Pro" [speed]="speed" class="absolute top-3 right-3"></span>
          </div>
        }
      </div>
    </div>
  `,
})
export class BadgeFlowDemo {
  readonly speeds = SPEEDS
}
