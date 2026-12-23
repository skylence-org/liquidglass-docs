import { ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { GlassCheckbox } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

// A label focuses and toggles the checkbox: `id` goes to the input and `for` is on the label. The first one
// is controlled (`[(checked)]`); the second keeps its own state and is a `circle` instead of the `rounded`
// default.
@Component({
  selector: 'app-checkbox-basic',
  imports: [GlassCheckbox],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div class="flex flex-col gap-4">
        <div class="inline-flex items-start gap-3">
          <span lgGlassCheckbox id="remember" [(checked)]="remember"></span>
          <label
            for="remember"
            class="flex min-h-[22px] cursor-pointer flex-col justify-center text-[13px] leading-5 font-medium text-foreground select-none"
          >
            Remember this device
          </label>
        </div>
        <div class="inline-flex items-start gap-3">
          <span lgGlassCheckbox id="circle" shape="circle"></span>
          <label
            for="circle"
            class="flex min-h-[22px] cursor-pointer flex-col justify-center text-[13px] leading-5 font-medium text-foreground select-none"
          >
            Circle
          </label>
        </div>
      </div>
    </div>
  `,
})
export class CheckboxBasicDemo {
  readonly remember = signal(true)
}
