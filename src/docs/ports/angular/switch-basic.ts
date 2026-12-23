import { ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { GlassSwitch } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

// A label and its description focus and toggle the switch: `id` goes to the input and `for` is on the label.
// `[(checked)]` keeps the state in a signal of yours.
@Component({
  selector: 'app-switch-basic',
  imports: [GlassSwitch],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div class="inline-flex items-center gap-3">
        <span lgGlassSwitch id="notifications" [(checked)]="on"></span>
        <label for="notifications" class="relative flex cursor-pointer flex-col select-none">
          <span class="text-[13px] font-medium text-foreground">Notifications</span>
          <span class="text-[12px] text-muted-foreground">Banners and sounds</span>
        </label>
      </div>
    </div>
  `,
})
export class SwitchBasicDemo {
  readonly on = signal(true)
}
