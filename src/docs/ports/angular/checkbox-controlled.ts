import { ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { GlassCheckbox } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

// Controlled: `[(checked)]` keeps the state in a signal of yours.
@Component({
  selector: 'app-checkbox-controlled',
  imports: [GlassCheckbox],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-3">
      <span lgGlassCheckbox id="news" [(checked)]="news"></span>
      <label for="news" class="w-40 text-body-sm font-medium text-foreground"
        >Newsletter {{ news() ? 'on' : 'off' }}</label
      >
    </div>
  `,
})
export class CheckboxControlledDemo {
  readonly news = signal(true)
}
