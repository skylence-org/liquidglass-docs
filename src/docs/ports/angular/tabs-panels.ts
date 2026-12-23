import { ChangeDetectionStrategy, Component } from '@angular/core'
import { GlassTabPanel, GlassTabs } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const OPTIONS = [
  { value: 'files', label: 'Files' },
  { value: 'people', label: 'People' },
  { value: 'history', label: 'History' },
]

const PANEL = 'min-h-24 w-full rounded-lg p-3 text-center text-ui text-muted-foreground'

// Each GlassTabPanel is the panel of the tab with its `value`, and `[tabs]` tells it which tabs it belongs
// to: only the chosen tab's panel is shown, and the tab and the panel name each other for a screen reader.
// `size` is `sm`, `md` (the default) or `lg`.
@Component({
  selector: 'app-tabs-panels',
  imports: [GlassTabPanel, GlassTabs],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div class="flex w-full max-w-md flex-col items-center gap-3">
        <div lgGlassTabs #tabs aria-label="Library" size="lg" [options]="options" defaultValue="files"></div>
        <div lgGlassTabPanel [tabs]="tabs" value="files" [class]="panel">12 files, 3 of them shared.</div>
        <div lgGlassTabPanel [tabs]="tabs" value="people" [class]="panel">4 people can edit, 9 can read.</div>
        <div lgGlassTabPanel [tabs]="tabs" value="history" [class]="panel">Last changed today at 09:41.</div>
      </div>
    </div>
  `,
})
export class TabsPanelsDemo {
  readonly options = OPTIONS
  readonly panel = PANEL
}
