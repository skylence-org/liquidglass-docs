import { ChangeDetectionStrategy, Component } from '@angular/core'
import { GlassSwitch } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

// `disabled` goes to the input: no focus, no toggling, and the glass does not light.
@Component({
  selector: 'app-switch-disabled',
  imports: [GlassSwitch],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-10">
      <span lgGlassSwitch disabled aria-label="Disabled, off"></span>
      <span lgGlassSwitch disabled defaultChecked aria-label="Disabled, on"></span>
    </div>
  `,
})
export class SwitchDisabledDemo {}
