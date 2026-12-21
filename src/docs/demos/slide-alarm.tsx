import '@skylence-ai/liquidglass-react/glass.css'
import { AlarmClockIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButton, GlassSlideToConfirm } from '@skylence-ai/liquidglass-react'
import { useEffect, useState, type ReactNode } from 'react'

const clock = (): string => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })

// An alarm laid on its side: your own clock on the left, Snooze and the slide stacked on the right. Snooze is tinted
// glass (`material="tinted"`, from its background class). The track is bare (`fill={false}`): the thumb pulls no fill
// behind it. Where the two would not fit side by side (a phone), the clock moves on top.
export function SlideAlarmDemo(): ReactNode {
  // Read after mounting, so the server's time is never shown.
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

  return (
    <div className="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div className="@container w-full max-w-2xl">
        <div className="flex flex-col items-center gap-8 @lg:flex-row @lg:justify-between">
          <div className="flex flex-col items-center @lg:items-start">
            <p className="flex items-center gap-2 text-lg text-muted-foreground">
              <HugeiconsIcon icon={AlarmClockIcon} className="size-5" />
              <span>
                <span className="font-light">Time to</span> <span className="font-display">wake up</span>
              </span>
            </p>
            <p
              className={`mt-1 text-7xl font-semibold tracking-tight text-foreground tabular-nums ${time === '' ? 'invisible' : ''}`}
            >
              {time === '' ? '00:00' : time}
            </p>
          </div>
          <div className="flex w-full max-w-72 flex-col gap-3">
            <GlassButton material="tinted" className="h-24 w-full text-xl font-semibold bg-orange-500 text-white">
              Snooze
            </GlassButton>
            <GlassSlideToConfirm
              size="xl"
              fill={false}
              icon={<span className="block size-7 rounded-md bg-neutral-900" />}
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
