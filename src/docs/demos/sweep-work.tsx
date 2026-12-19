import { useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'

const PAGES = [
  { name: 'Yesterday', fill: '#3291FF', ink: '#ffffff' },
  { name: 'Today', fill: '#30d158', ink: '#000000' },
]

function Page({ page }: { page: (typeof PAGES)[number] }): ReactNode {
  return (
    <div
      className="flex h-20 w-56 items-center justify-center rounded-lg text-body-sm font-medium"
      style={{ background: page.fill, color: page.ink }}
    >
      {page.name}
    </div>
  )
}

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

const until = (ready: () => boolean): Promise<void> =>
  new Promise((resolve) => {
    const check = (): void => {
      if (ready()) resolve()
      else setTimeout(check, 100)
    }
    check()
  })

// `work` is what the page waits on. The page leans in while it is pending and the wave leaves once it
// settles, so `change` swaps a page that is already there. A `work` that rejects leaves the page as
// it is, and one that never settles holds the sweep on the screen: give it a limit where that can happen.
// `sweepPage` returns at once, so the button stays disabled until `canSweep()` is true again: a press
// while a sweep is still on the screen would get `false` and turn the page with no wave.
export function SweepWorkDemo(): ReactNode {
  const [index, setIndex] = useState(0)
  const [status, setStatus] = useState('Ready')
  const [busy, setBusy] = useState(false)
  const page = PAGES[index] ?? PAGES[0]!
  const load = async (control: HTMLElement): Promise<void> => {
    const next = 1 - index
    const show = (): void => {
      flushSync(() => {
        setIndex(next)
        setStatus('Turned')
      })
    }
    setBusy(true)
    setStatus('Loading')
    const work = wait(1500)
    try {
      const { canSweep, sweepFrom, sweepPage } = await import('@skylence-ai/liquidglass/page-effects')
      const played = sweepPage({ ...sweepFrom(control, 'bottom'), work, change: show })
      await work
      if (played) await until(canSweep)
      else show()
    } catch {
      show()
    }
    setBusy(false)
  }
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
      <div className="flex flex-col items-center gap-4">
        <Page page={page} />
        <button
          type="button"
          disabled={busy}
          onClick={(event) => {
            void load(event.currentTarget)
          }}
          className="h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default"
        >
          Load the next page
        </button>
        <p role="status" className="h-5 text-ui text-muted-foreground">
          {status}
        </p>
      </div>
    </div>
  )
}
