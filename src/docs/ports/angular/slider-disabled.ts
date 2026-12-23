import { ChangeDetectionStrategy, Component } from '@angular/core'
import { GlassSlider } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

// `disabled` goes to the input: no focus, no dragging, and the track is dimmed.
@Component({
  selector: 'app-slider-disabled',
  imports: [GlassSlider],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
      <div lgGlassSlider label="Volume" showValue disabled [defaultValue]="60" class="w-full max-w-sm"></div>
    </div>
  `,
})
export class SliderDisabledDemo {}
