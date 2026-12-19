import { useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'

const PAGES = [
  { name: 'First page', fill: '#3291FF', ink: '#ffffff' },
  { name: 'Second page', fill: '#ff9f0a', ink: '#000000' },
]

// `sweepPage` turns the page behind a wave. `sweepFrom` reads the pressed button for where the wave
// starts, `work` is what the wave waits on (nothing here) and `change` turns the page: it runs once,
// inside the view transition, so the state update is flushed at once. `false` means nothing played
// (no view transitions, a hidden page, a sweep already on the screen) and `change` was not called.
// The effects load on the first press, so a visitor who never presses does not pay for them.
export function SweepBasicDemo(): ReactNode {
  const [index, setIndex] = useState(0)
  const page = PAGES[index] ?? PAGES[0]!
  const turn = async (control: HTMLElement): Promise<void> => {
    const next = 1 - index
    const show = (): void => {
      flushSync(() => {
        setIndex(next)
      })
    }
    try {
      const { sweepFrom, sweepPage } = await import('@skylence-ai/liquidglass/page-effects')
      if (!sweepPage({ ...sweepFrom(control, 'center'), work: Promise.resolve(), change: show })) show()
    } catch {
      show()
    }
  }
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
      <div className="flex flex-col items-center gap-5">
        <div
          className="flex h-20 w-56 items-center justify-center rounded-lg text-body-sm font-medium"
          style={{ background: page.fill, color: page.ink }}
        >
          {page.name}
        </div>
        <button
          type="button"
          onClick={(event) => {
            void turn(event.currentTarget)
          }}
          className="h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background"
        >
          Turn the page
        </button>
      </div>
    </div>
  )
}
