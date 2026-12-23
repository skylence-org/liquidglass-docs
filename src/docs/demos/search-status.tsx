import '@skylence-ai/liquidglass-react/glass.css'
import { Home01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassSearch, type GlassSearchLayer } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const LAYERS: GlassSearchLayer[] = [
  {
    value: 'rooms',
    label: 'Kamers',
    icon: <HugeiconsIcon icon={Home01Icon} />,
    items: [
      { value: 'kitchen', label: 'Keuken' },
      { value: 'bedroom', label: 'Slaapkamer' },
      { value: 'garden', label: 'Tuin' },
    ],
  },
]

const status = (results: number): string =>
  results === 0 ? 'Geen kamer gevonden' : results === 1 ? '1 kamer' : `${results} kamers`

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// A field in Dutch. `status` is what a screen reader is told of the results, given how many there are, and `empty`
// what the list shows when nothing matches.
export function SearchStatusDemo(): ReactNode {
  return (
    <DemoScene>
      {(scene) => (
        <GlassSearch
          label="Zoek een kamer"
          placeholder="Zoek een kamer"
          layers={LAYERS}
          backdrop={scene}
          className="w-[calc(100%-2rem)] max-w-md"
          lang="nl"
          empty="Geen kamer gevonden"
          status={status}
        />
      )}
    </DemoScene>
  )
}
