import { ChangeDetectionStrategy, Component } from '@angular/core'
import { GlassSlider } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

// `min`, `max` and `step` are the input's own. The value is always a multiple of `step` from `min`,
// and `min` can be negative.
@Component({
  selector: 'app-slider-range',
  imports: [GlassSlider],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-6 rounded-xl bg-stage p-6">
      <div lgGlassSlider label="0 to 100" showValue [defaultValue]="50" class="w-full max-w-sm"></div>
      <div
        lgGlassSlider
        label="-50 to 50, step 10"
        showValue
        [min]="-50"
        [max]="50"
        [step]="10"
        [defaultValue]="-20"
        class="w-full max-w-sm"
      ></div>
      <div
        lgGlassSlider
        label="0 to 1, step 0.1"
        showValue
        [min]="0"
        [max]="1"
        [step]="0.1"
        [defaultValue]="0.3"
        class="w-full max-w-sm"
      ></div>
    </div>
  `,
})
export class SliderRangeDemo {}
