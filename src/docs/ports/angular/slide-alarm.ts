import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core'
import { GlassButton, GlassSlideToConfirm } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const clock = (): string => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })

// An alarm laid on its side: your own clock on the left (read after mounting, so the server's time is never
// shown), Snooze and the slide stacked on the right. Snooze is a flat orange pill, so it uses `tier="css"`.
// The track is bare (`[fill]="false"`): the thumb pulls no fill behind it. With `mirror`, the held thumb's
// rim picks up the orange button above it. `color` and `ink` are the success (a dark pill, white in the
// dark), and the icon takes the text colour. Where the two would not fit side by side (a phone), the clock
// moves on top.
@Component({
  selector: 'app-slide-alarm',
  imports: [GlassButton, GlassSlideToConfirm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-template #thumb>
      <span class="block size-7 rounded-md bg-current"></span>
    </ng-template>

    <div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div class="@container w-full max-w-2xl">
        <div class="flex flex-col items-center gap-8 @lg:flex-row @lg:justify-between">
          <div class="flex flex-col items-center @lg:items-start">
            <p class="flex items-center gap-2 text-lg text-neutral-600 dark:text-neutral-400">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                class="size-5"
              >
                <path d="M5 13a7 7 0 1 0 14 0 7 7 0 1 0-14 0M12 9v4l2 2M5 3 2 6M19 3l3 3" />
              </svg>
              <span><span class="font-light">Time to</span>&ngsp;<span class="font-display">wake up</span></span>
            </p>
            <p
              class="mt-1 text-7xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white"
              [class.invisible]="time() === ''"
            >
              {{ time() === '' ? '00:00' : time() }}
            </p>
          </div>
          <div class="flex w-full max-w-72 flex-col gap-3">
            <button
              lgGlassButton
              material="tinted"
              tier="css"
              class="h-24 w-full bg-orange-500 text-xl font-semibold text-white outline-none transition-transform duration-150 focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 motion-safe:active:scale-[0.97]"
            >
              Snooze
            </button>
            <div
              lgGlassSlideToConfirm
              label="Slide to stop"
              size="xl"
              [fill]="false"
              mirror
              color="var(--pill)"
              ink="var(--pill-ink)"
              class="[--pill-ink:var(--color-white)] [--pill:var(--color-neutral-900)] dark:[--pill-ink:var(--color-neutral-900)] dark:[--pill:var(--color-white)]"
              [icon]="thumb"
              successLabel="Stopped"
              [resetAfter]="2600"
              [confirm]="stop"
            ></div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class SlideAlarmDemo {
  readonly time = signal('')
  readonly stop = (): void => {}
  private readonly destroyRef = inject(DestroyRef)

  constructor() {
    afterNextRender(() => {
      this.time.set(clock())
      const ticking = setInterval(() => {
        this.time.set(clock())
      }, 1000)
      this.destroyRef.onDestroy(() => {
        clearInterval(ticking)
      })
    })
  }
}
