import type { SweepFrom, SweepLook } from '@skylence-ai/liquidglass/page-effects'
import { useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'

const FROMS: SweepFrom[] = ['top', 'bottom', 'left', 'right', 'center']
const LOOKS: SweepLook[] = ['wave', 'band']
// Four colours of your own: deep, vivid, light, pale. `null` is the library's palette.
type Colour = 'Palette' | 'Blue' | 'Orange'
const COLOURS: Record<Colour, string[] | null> = {
  Palette: null,
  Blue: ['#0a3d91', '#3291ff', '#9ed0ff', '#e6f3ff'],
  Orange: ['#7a2e00', '#ff9f0a', '#ffd08a', '#fff2dc'],
}
const COLOUR_NAMES: Colour[] = ['Palette', 'Blue', 'Orange']
const PAGES = [
  { name: 'Blue page', fill: '#3291FF', ink: '#ffffff' },
  { name: 'Green page', fill: '#30d158', ink: '#000000' },
]

const chip = (on: boolean): string =>
  on
    ? 'h-8 cursor-pointer rounded-full bg-foreground px-4 text-ui font-medium text-background'
    : 'h-8 cursor-pointer rounded-full border border-border-strong px-4 text-ui font-medium text-foreground'

function Page({ page }: { page: (typeof PAGES)[number] }): ReactNode {
  return (
    <div
      className="flex h-16 w-56 items-center justify-center rounded-lg text-body-sm font-medium"
      style={{ background: page.fill, color: page.ink }}
    >
      {page.name}
    </div>
  )
}

function Choice<T extends string>({
  label,
  names,
  active,
  onPick,
}: {
  label: string
  names: T[]
  active: T | undefined
  onPick: (name: T) => void
}): ReactNode {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label={label}>
      {names.map((name) => (
        <button
          key={name}
          type="button"
          aria-pressed={name === active}
          onClick={() => {
            onPick(name)
          }}
          className={chip(name === active)}
        >
          {name}
        </button>
      ))}
    </div>
  )
}

// `from` is the side the wave comes from (or a `center` ring), `look` is `wave` or `band` (the band is also
// what plays where there is no WebGL2) and `colors` replaces the palette. Under reduced motion none of
// them shows: the page changes inside the browser's own cross-fade, opacity only.
export function SweepOptionsDemo(): ReactNode {
  const [index, setIndex] = useState(0)
  const [from, setFrom] = useState<SweepFrom>('left')
  const [look, setLook] = useState<SweepLook>('wave')
  const [colour, setColour] = useState<Colour>('Blue')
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
      const played = sweepPage({
        ...sweepFrom(control, from),
        tune: { look },
        colors: COLOURS[colour],
        work: Promise.resolve(),
        change: show,
      })
      if (!played) show()
    } catch {
      show()
    }
  }
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
      <div className="flex flex-col items-center gap-5">
        <Choice label="From" names={FROMS} active={from} onPick={setFrom} />
        <Choice label="Look" names={LOOKS} active={look} onPick={setLook} />
        <Choice label="Colours" names={COLOUR_NAMES} active={colour} onPick={setColour} />
        <Page page={page} />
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
