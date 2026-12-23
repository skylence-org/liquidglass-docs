import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
} from '@angular/core'
import { GlassCounter, GlassTabs } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const DISTANCE: Record<string, number> = { day: 8.4, week: 52.1, month: 214, year: 2480 }

const OPTIONS = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
]

// Click or drag: the selection slides as a lens that bends the labels it passes. The figure rolls to its new
// value: GlassCounter turns each digit on a drum. The page owns the value (`[(value)]`).
@Component({
  selector: 'app-tabs-distance',
  imports: [GlassCounter, GlassTabs],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div class="flex flex-col items-center gap-8">
        <div class="text-center">
          <p class="text-6xl font-semibold tracking-tight text-foreground tabular-nums">
            <span lgGlassCounter [value]="distance()" locales="en-US"></span>
            <span class="ml-1.5 text-2xl font-medium text-muted-foreground">km</span>
          </p>
          <p class="mt-2 text-sm text-muted-foreground">Distance this {{ range() }}</p>
        </div>
        <div lgGlassTabs aria-label="Range" [size]="narrow() ? 'sm' : 'lg'" [(value)]="range" [options]="options"></div>
      </div>
    </div>
  `,
})
export class TabsDistanceDemo {
  readonly options = OPTIONS
  readonly range = signal('week')
  readonly distance = computed(() => DISTANCE[this.range()] ?? 0)
  /** On a phone under 360px the four large segments are wider than the screen: the small ones fit. */
  readonly narrow = signal(false)
  private readonly destroyRef = inject(DestroyRef)

  constructor() {
    afterNextRender(() => {
      const query = matchMedia('(max-width: 359px)')
      const measure = (): void => {
        this.narrow.set(query.matches)
      }
      query.addEventListener('change', measure)
      measure()
      this.destroyRef.onDestroy(() => {
        query.removeEventListener('change', measure)
      })
    })
  }
}
