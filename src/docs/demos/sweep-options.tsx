import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassTabs } from '@skylence-ai/liquidglass-react'
import type { SweepFrom, SweepLook } from '@skylence-ai/liquidglass/page-effects'
import { useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'

import { DemoScene } from '../../site/demo-scene.tsx'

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

const options = (names: readonly string[]): { value: string; label: string }[] =>
  names.map((name) => ({ value: name, label: name }))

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

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
function Choices({
  from,
  look,
  colour,
  onFrom,
  onLook,
  onColour,
}: {
  from: SweepFrom
  look: SweepLook
  colour: Colour
  onFrom: (from: SweepFrom) => void
  onLook: (look: SweepLook) => void
  onColour: (colour: Colour) => void
}): ReactNode {
  return (
    <>
      <GlassTabs
        aria-label="From"
        size="sm"
        options={options(FROMS)}
        value={from}
        onValueChange={(value) => {
          onFrom(FROMS.find((side) => side === value) ?? 'left')
        }}
      />
      <GlassTabs
        aria-label="Look"
        size="sm"
        options={options(LOOKS)}
        value={look}
        onValueChange={(value) => {
          onLook(value === 'band' ? 'band' : 'wave')
        }}
      />
      <GlassTabs
        aria-label="Colours"
        size="sm"
        options={options(COLOUR_NAMES)}
        value={colour}
        onValueChange={(value) => {
          onColour(COLOUR_NAMES.find((name) => name === value) ?? 'Blue')
        }}
      />
    </>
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
    <DemoScene rows={9} className="min-h-[27rem] flex-col gap-4 p-6">
      {(scene) => (
        <>
          <Choices from={from} look={look} colour={colour} onFrom={setFrom} onLook={setLook} onColour={setColour} />
          <Page page={page} />
          <GlassButton
            backdrop={scene}
            size="lg"
            onClick={(event) => {
              void turn(event.currentTarget)
            }}
          >
            Turn the page
          </GlassButton>
        </>
      )}
    </DemoScene>
  )
}
