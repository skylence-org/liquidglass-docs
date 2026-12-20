import '@skylence-ai/liquidglass-react/glass.css'
import { Search01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassSearch, type GlassSearchLayer } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const CITIES = [
  'Amsterdam',
  'Antwerp',
  'Athens',
  'Berlin',
  'Bern',
  'Brussels',
  'Budapest',
  'Lisbon',
  'London',
  'Madrid',
]

// A layer can answer later: `search` gets the text and an `AbortSignal` that fires when the text changes.
// What it resolves is listed under the text, and a search that rejects is dropped.
function findCities(query: string, signal: AbortSignal): Promise<{ value: string; label: string }[]> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const wanted = query.trim().toLowerCase()
      resolve(
        CITIES.filter((city) => city.toLowerCase().includes(wanted)).map((city) => ({ value: city, label: city })),
      )
    }, 700)
    signal.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    })
  })
}

const LAYERS: GlassSearchLayer[] = [
  { value: 'cities', label: 'Cities', icon: <HugeiconsIcon icon={Search01Icon} />, search: findCities },
]

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
export function SearchAsyncDemo(): ReactNode {
  const [picked, setPicked] = useState('Pick a city')
  return (
    <DemoScene className="min-h-[30rem]">
      {(scene) => (
        <>
          <p role="status" className="absolute top-5 h-5 text-ui text-muted-foreground">
            {picked}
          </p>
          <GlassSearch
            label="Find a city"
            placeholder="Find a city"
            layers={LAYERS}
            limit={3}
            backdrop={scene}
            className="w-[calc(100%-2rem)] max-w-md"
            onAction={(item) => {
              setPicked(`Going to ${item.label}`)
            }}
          />
        </>
      )}
    </DemoScene>
  )
}
