import { ChangeDetectionStrategy, Component } from '@angular/core'
import { GlassCheckbox } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

// `disabled` goes to the input: no focus, no toggling, and a press does not light the glass. A disabled
// `<fieldset>` disables every checkbox inside it the same way.
@Component({
  selector: 'app-checkbox-disabled',
  imports: [GlassCheckbox],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 flex-col gap-8">
      <div class="flex items-center gap-10">
        <span lgGlassCheckbox disabled aria-label="Disabled, unchecked"></span>
        <span lgGlassCheckbox disabled defaultChecked aria-label="Disabled, checked"></span>
      </div>
      <fieldset disabled class="flex items-center gap-10 border-0 p-0">
        <legend class="sr-only">Disabled fieldset</legend>
        <span lgGlassCheckbox aria-label="In a disabled fieldset, unchecked"></span>
        <span lgGlassCheckbox defaultChecked aria-label="In a disabled fieldset, checked"></span>
      </fieldset>
    </div>
  `,
})
export class CheckboxDisabledDemo {}
