import { ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { GlassCounter, GlassSlider } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

// A readout for a slider: `follow` makes the drums turn with the thumb, and `format` writes the number as a
// percent (the value is a fraction, 0 to 1).
@Component({
  selector: 'app-counter-slider',
  imports: [GlassCounter, GlassSlider],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-5 rounded-xl bg-stage p-6">
      <span
        lgGlassCounter
        [value]="volume() / 100"
        follow
        [format]="{ style: 'percent' }"
        class="text-4xl font-semibold text-foreground"
      ></span>
      <div lgGlassSlider label="Volume" [(value)]="volume" class="w-full max-w-sm"></div>
    </div>
  `,
})
export class CounterSliderDemo {
  readonly volume = signal(40)
}
