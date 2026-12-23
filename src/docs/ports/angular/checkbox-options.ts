import { ChangeDetectionStrategy, Component } from '@angular/core'
import { GlassCheckbox } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const COLORS = [
  { name: 'Blue', color: '#3291FF' },
  { name: 'Green', color: '#30d158' },
  { name: 'Orange', color: '#ff9f0a' },
  { name: 'Purple', color: '#bf5af2' },
]

// `size` is the box's side: sm 18, md 22 (the default) or lg 28 px. `shape` is `rounded` (the
// default) or `circle`. `color` is the box while checked, a hex, rgb() or named colour (not a CSS
// variable).
@Component({
  selector: 'app-checkbox-options',
  imports: [GlassCheckbox],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 flex-col gap-8">
      <div class="flex items-center gap-6 sm:gap-10">
        <span lgGlassCheckbox size="sm" defaultChecked aria-label="Small"></span>
        <span lgGlassCheckbox size="md" defaultChecked aria-label="Medium"></span>
        <span lgGlassCheckbox size="lg" defaultChecked aria-label="Large"></span>
      </div>
      <div class="flex items-center gap-6 sm:gap-10">
        <span lgGlassCheckbox shape="rounded" defaultChecked aria-label="Rounded"></span>
        <span lgGlassCheckbox shape="circle" defaultChecked aria-label="Circle"></span>
      </div>
      <div class="grid grid-cols-2 justify-items-center gap-x-10 gap-y-6 sm:grid-cols-4">
        @for (item of colors; track item.name) {
          <span lgGlassCheckbox [color]="item.color" defaultChecked [aria-label]="item.name"></span>
        }
      </div>
    </div>
  `,
})
export class CheckboxOptionsDemo {
  readonly colors = COLORS
}
