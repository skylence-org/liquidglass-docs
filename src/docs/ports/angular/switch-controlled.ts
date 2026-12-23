import { ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { GlassSwitch } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

// Controlled: `[(checked)]` is the state you own, or bind `[checked]` and hear `(checkedChange)` yourself.
@Component({
  selector: 'app-switch-controlled',
  imports: [GlassSwitch],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-4">
      <span lgGlassSwitch id="wifi" [(checked)]="wifi"></span>
      <label for="wifi" class="w-24 text-body-sm font-medium text-foreground">Wi-Fi {{ wifi() ? 'on' : 'off' }}</label>
    </div>
  `,
})
export class SwitchControlledDemo {
  readonly wifi = signal(true)
}
