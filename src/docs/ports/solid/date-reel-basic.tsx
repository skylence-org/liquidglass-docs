import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassButton, GlassDateReel } from '@skylence-ai/liquidglass-solid'
import { createSignal, type JSX, onMount } from 'solid-js'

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
// reel and use the arrow keys (each reel is a number input). The value is an ISO string, and `onValueChange`
// runs once a reel has come to rest on a new entry. The group needs a name: `aria-label` or
// `aria-labelledby`. The buttons set the value and the reels turn to it, one after another; the orange and
// the violet are tinted glass, the middle one clear, and `backdrop="body"` makes it bend the page itself, the
// two buttons beside it included. A fixed first value keeps the server and client render the same; tomorrow
// at nine is set once mounted.
export function DateReelBasicDemo(): JSX.Element {
  const [value, setValue] = createSignal('2026-12-19T09:30')
  const [when, setWhen] = createSignal<string | null>(null)
  const rest = (next: string): void => {
    setValue(next)
    setWhen(next)
  }
  const soon = (): void => {
    rest(inAnHour())
  }
  const tomorrow = (): void => {
    rest(atNine(1))
  }
  const monday = (): void => {
    rest(atNine(nextMonday()))
  }
  onMount(() => {
    setValue(atNine(1))
  })
  return (
    <div class="relative flex min-h-[32rem] w-full flex-col items-center justify-center gap-5 overflow-hidden rounded-xl bg-stage p-6 max-sm:min-h-[464px]">
      <GlassDateReel aria-label="Meeting time" minuteStep={5} value={value()} onValueChange={rest} />
      <div class="flex flex-wrap justify-center gap-2">
        <GlassButton size="sm" material="tinted" class="bg-orange-500 text-white" onClick={soon}>
          In an hour
        </GlassButton>
        <GlassButton backdrop="body" size="sm" onClick={tomorrow}>
          Tomorrow, 9:00
        </GlassButton>
        <GlassButton size="sm" material="tinted" class="bg-purple-600 text-white" onClick={monday}>
          Monday, 9:00
        </GlassButton>
      </div>
      <p role="status" class="h-5 text-ui text-muted-foreground tabular-nums">
        {inWords(when())}
      </p>
    </div>
  )
}
