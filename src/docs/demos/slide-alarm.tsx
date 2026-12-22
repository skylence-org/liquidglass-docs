import '@skylence-ai/liquidglass-react/glass.css'
import { AlarmClockIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButton, GlassSlideToConfirm } from '@skylence-ai/liquidglass-react'
import { useEffect, useState, type ReactNode } from 'react'

const clock = (): string => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })

// Read after mounting, so the server's time is never shown.
function useClock(): string {
  const [time, setTime] = useState('')
  useEffect(() => {
    setTime(clock())
    const id = setInterval(() => {
      setTime(clock())
    }, 1000)
    return () => {
      clearInterval(id)
    }
  }, [])
  return time
}

// An alarm laid on its side: your own clock on the left, Snooze and the slide stacked on the right. Snooze is a flat
// orange pill, so it uses `tier="css"` (the original draws it flat too, with its own press and focus classes). The
// track is bare (`fill={false}`): the thumb pulls no fill behind it. With `mirror`, the held thumb's rim picks up the
// orange button above it. `color` and `ink` are the success (a dark pill, white in the dark), and the icon takes the
// text colour. Where the two would not fit side by side (a phone), the clock moves on top.
export function SlideAlarmDemo(): ReactNode {
  const time = useClock()

  return (
    <div className="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div className="@container w-full max-w-2xl">
        <div className="flex flex-col items-center gap-8 @lg:flex-row @lg:justify-between">
          <div className="flex flex-col items-center @lg:items-start">
            <p className="flex items-center gap-2 text-lg text-neutral-600 dark:text-neutral-400">
              <HugeiconsIcon icon={AlarmClockIcon} className="size-5" />
              <span>
                <span className="font-light">Time to</span> <span className="font-display">wake up</span>
              </span>
            </p>
            <p
              className={`mt-1 text-7xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white ${time === '' ? 'invisible' : ''}`}
            >
              {time === '' ? '00:00' : time}
            </p>
          </div>
          <div className="flex w-full max-w-72 flex-col gap-3">
            <GlassButton
              material="tinted"
              tier="css"
              className="h-24 w-full bg-orange-500 text-xl font-semibold text-white outline-none transition-transform duration-150 focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 motion-safe:active:scale-[0.97]"
            >
              Snooze
            </GlassButton>
            <GlassSlideToConfirm
              size="xl"
              fill={false}
              mirror
              icon={<span className="block size-7 rounded-md bg-current" />}
              color="var(--pill)"
              ink="var(--pill-ink)"
              className="[--pill-ink:var(--color-white)] [--pill:var(--color-neutral-900)] dark:[--pill-ink:var(--color-neutral-900)] dark:[--pill:var(--color-white)]"
              successLabel="Stopped"
              resetAfter={2600}
              onConfirm={() => {}}
            >
              Slide to stop
            </GlassSlideToConfirm>
          </div>
        </div>
      </div>
    </div>
  )
}
