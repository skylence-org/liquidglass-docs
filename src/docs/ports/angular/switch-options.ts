import { ChangeDetectionStrategy, Component } from '@angular/core'
import { GlassSwitch } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const COLORS = ['#3291FF', '#30d158', '#ff9f0a', '#bf5af2']

// `size` is the track's height: sm 22, md 28 (the default) or lg 36 px. `color` is the track
// while on, a hex, rgb() or named colour (not a CSS variable).
@Component({
  selector: 'app-switch-options',
  imports: [GlassSwitch],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 flex-col gap-8">
      <div class="flex items-center gap-6 sm:gap-10">
        <span lgGlassSwitch size="sm" defaultChecked aria-label="Small"></span>
        <span lgGlassSwitch size="md" defaultChecked aria-label="Medium"></span>
        <span lgGlassSwitch size="lg" defaultChecked aria-label="Large"></span>
      </div>
      <div class="grid grid-cols-2 justify-items-center gap-x-10 gap-y-6 sm:grid-cols-4">
        @for (color of colors; track color) {
          <span lgGlassSwitch [color]="color" defaultChecked [aria-label]="color"></span>
        }
      </div>
    </div>
  `,
})
export class SwitchOptionsDemo {
  readonly colors = COLORS
}
