import { ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { GlassCounter, GlassSlider } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

// Controlled: `[(value)]` keeps the value in a signal of yours. The label and the value above the track and
// the icons beside it are plain markup around the slider: `id` and `for` name it, and GlassCounter rolls the
// digits.
@Component({
  selector: 'app-slider-basic',
  imports: [GlassCounter, GlassSlider],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div class="flex w-full max-w-sm flex-col gap-2">
        <div class="flex items-center justify-between px-1 text-[13px] font-medium">
          <label for="brightness" class="text-foreground">Brightness</label>
          <span lgGlassCounter [value]="brightness()" follow class="text-muted-foreground"></span>
        </div>
        <div class="flex items-center gap-4 text-muted-foreground">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            class="size-4 shrink-0"
          >
            <path d="M21 14.5A9.5 9.5 0 1 1 9.5 3 8.5 8.5 0 0 0 21 14.5Z" />
          </svg>
          <div lgGlassSlider id="brightness" [(value)]="brightness" class="flex-1"></div>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            class="size-4 shrink-0"
          >
            <circle cx="12" cy="12" r="5" />
            <path
              d="M12 2v1.5M12 20.5V22M19.1 19.1 18 18M6 6 4.9 4.9M22 12h-1.5M3.5 12H2M19.1 4.9 18 6M6 18l-1.1 1.1"
            />
          </svg>
        </div>
      </div>
    </div>
  `,
})
export class SliderBasicDemo {
  readonly brightness = signal(40)
}
