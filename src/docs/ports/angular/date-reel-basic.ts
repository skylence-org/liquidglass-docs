import { afterNextRender, ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { GlassButton, GlassDateReel } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const pad = (n: number): string => String(n).padStart(2, '0')
const stamp = (d: Date): string =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`

/**
 * From now, on every press: the top of the next hour (a multiple of the 5 minute step), tomorrow at nine, or the
 * next Monday at nine.
 */
const inAnHour = (): string => {
  const d = new Date(Date.now() + 3_600_000)
  d.setMinutes(0, 0, 0)
  return stamp(d)
}
const atNine = (days: number): string => {
  const d = new Date()
  d.setDate(d.getDate() + days)
  d.setHours(9, 0, 0, 0)
  return stamp(d)
}
const nextMonday = (): number => (8 - new Date().getDay()) % 7 || 7
const lang = (): string | undefined => document.documentElement.lang || undefined
const STATUS_FORMAT: Intl.DateTimeFormatOptions = {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
}

/** The moment in words, once a reel has come to rest. */
const inWords = (value: string | null): string =>
  value === null ? '' : new Date(value).toLocaleString(lang(), STATUS_FORMAT)

// Reels for the date and the time that turn through one band: drag, flick, tap, scroll the wheel, or focus a
// reel and use the arrow keys (each reel is a number input). The value is an ISO string, and `(valueChange)`
// runs once a reel has come to rest on a new entry. The group needs a name: `aria-label` or
// `aria-labelledby`. The buttons set the value and the reels turn to it, one after another; the orange and
// the violet are tinted glass, the middle one clear, and `backdrop="body"` makes it bend the page itself, the
// two buttons beside it included. A fixed first value keeps the server and client render the same; tomorrow
// at nine is set once mounted.
@Component({
  selector: 'app-date-reel-basic',
  imports: [GlassButton, GlassDateReel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative flex min-h-[32rem] w-full flex-col items-center justify-center gap-5 overflow-hidden rounded-xl bg-stage p-6 max-sm:min-h-[464px]"
    >
      <div
        lgGlassDateReel
        aria-label="Meeting time"
        [minuteStep]="5"
        [value]="value()"
        (valueChange)="rest($event)"
      ></div>
      <div class="flex flex-wrap justify-center gap-2">
        <button lgGlassButton size="sm" material="tinted" class="bg-orange-500 text-white" (click)="soon()">
          In an hour
        </button>
        <button lgGlassButton backdrop="body" size="sm" (click)="tomorrow()">Tomorrow, 9:00</button>
        <button lgGlassButton size="sm" material="tinted" class="bg-purple-600 text-white" (click)="monday()">
          Monday, 9:00
        </button>
      </div>
      <p role="status" class="h-5 text-ui text-muted-foreground tabular-nums">{{ inWords(when()) }}</p>
    </div>
  `,
})
export class DateReelBasicDemo {
  readonly value = signal('2026-12-19T09:30')
  readonly when = signal<string | null>(null)
  readonly inWords = inWords

  constructor() {
    afterNextRender(() => {
      this.value.set(atNine(1))
    })
  }

  rest(next: string): void {
    this.value.set(next)
    this.when.set(next)
  }

  soon(): void {
    this.rest(inAnHour())
  }

  tomorrow(): void {
    this.rest(atNine(1))
  }

  monday(): void {
    this.rest(atNine(nextMonday()))
  }
}
