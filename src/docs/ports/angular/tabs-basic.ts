import { ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { GlassTabs } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const OPTIONS = [
  { value: 'overview', label: 'Overview' },
  { value: 'activity', label: 'Activity' },
  { value: 'settings', label: 'Settings' },
]

// Tabs of their own: `defaultValue` picks the first one, `(valueChange)` hears each choice. A click, the left
// and right arrows, Home and End all move the glass lens.
@Component({
  selector: 'app-tabs-basic',
  imports: [GlassTabs],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div
        lgGlassTabs
        aria-label="Project"
        [options]="options"
        defaultValue="overview"
        (valueChange)="chosen.set($event)"
      ></div>
      <p role="status" class="h-5 text-ui text-muted-foreground">Chosen: {{ chosen() }}</p>
    </div>
  `,
})
export class TabsBasicDemo {
  readonly options = OPTIONS
  readonly chosen = signal('overview')
}
