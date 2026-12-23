import { ChangeDetectionStrategy, Component } from '@angular/core'
import { GlassTabPanel, GlassTabs } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const OPTIONS = [
  { value: 'profile', label: 'Profile' },
  { value: 'security', label: 'Security' },
  { value: 'alerts', label: 'Alerts' },
]

const PANEL = 'min-h-24 min-w-0 flex-1 rounded-lg p-3 text-ui text-muted-foreground'

// `orientation="vertical"` stacks the tabs and moves with the up and down arrows. The panels are elements
// after the tab list, so a flex row around them puts the panels beside the list.
@Component({
  selector: 'app-tabs-vertical',
  imports: [GlassTabPanel, GlassTabs],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div class="flex w-full max-w-md items-start gap-4">
        <div
          lgGlassTabs
          #tabs
          aria-label="Account"
          orientation="vertical"
          [options]="options"
          defaultValue="profile"
        ></div>
        <div lgGlassTabPanel [tabs]="tabs" value="profile" [class]="panel">
          Your name, photo and the address you sign in with.
        </div>
        <div lgGlassTabPanel [tabs]="tabs" value="security" [class]="panel">
          Your password and the devices that are signed in.
        </div>
        <div lgGlassTabPanel [tabs]="tabs" value="alerts" [class]="panel">What we email you, and how often.</div>
      </div>
    </div>
  `,
})
export class TabsVerticalDemo {
  readonly options = OPTIONS
  readonly panel = PANEL
}
