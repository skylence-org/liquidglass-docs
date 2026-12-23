import { ChangeDetectionStrategy, Component } from '@angular/core'
import { GlassBadge } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const PEOPLE = [
  { initials: 'AL', name: 'Ada', colour: '#22c55e', status: 'Online' },
  { initials: 'GH', name: 'Grace', colour: '#f59e0b', status: 'Away' },
  { initials: 'LT', name: 'Linus', colour: '#a1a1aa', status: 'Offline' },
]

// A `dot` has no text, so it is hidden from assistive technology unless you name it with `aria-label`: each
// one here says the status. It sits on the corner of its positioned parent, and `color` is the dot's colour.
@Component({
  selector: 'app-badge-dot',
  imports: [GlassBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div class="flex items-center justify-center gap-6">
        @for (item of people; track item.name) {
          <div class="flex flex-col items-center gap-2">
            <div class="relative">
              <div
                class="flex size-12 items-center justify-center rounded-full bg-muted text-ui font-medium text-foreground"
              >
                {{ item.initials }}
              </div>
              <span
                lgGlassBadge
                variant="dot"
                [color]="item.colour"
                [aria-label]="item.status"
                class="absolute right-0 bottom-0"
              ></span>
            </div>
            <span class="text-caption text-muted-foreground">{{ item.name }}</span>
          </div>
        }
      </div>
    </div>
  `,
})
export class BadgeDotDemo {
  readonly people = PEOPLE
}
