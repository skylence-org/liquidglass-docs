import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSelect } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const CITIES = [
  { value: 'amsterdam', label: 'Amsterdam', group: 'Netherlands' },
  { value: 'rotterdam', label: 'Rotterdam', group: 'Netherlands' },
  { value: 'utrecht', label: 'Utrecht', group: 'Netherlands' },
  { value: 'antwerp', label: 'Antwerp', group: 'Belgium' },
  { value: 'brussels', label: 'Brussels', group: 'Belgium' },
  { value: 'ghent', label: 'Ghent', group: 'Belgium' },
  { value: 'lyon', label: 'Lyon', group: 'France' },
  { value: 'orleans', label: 'Orléans', group: 'France' },
  { value: 'paris', label: 'Paris', group: 'France' },
  { value: 'berlin', label: 'Berlin', group: 'Germany' },
  { value: 'cologne', label: 'Cologne', group: 'Germany' },
  { value: 'munich', label: 'Munich', group: 'Germany' },
]

const status = (results: number): string =>
  results === 0 ? 'No city found' : results === 1 ? '1 city' : `${results} cities`

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `search` puts a field over the list. An option's `group` is the heading it stands under, and typing it finds the
// whole group. `empty` is what the list shows when nothing matches, `status` what a screen reader is told.
export function SelectSearchDemo(): ReactNode {
  return (
    <DemoScene gridOffset={[0, 14]}>
      {(scene) => (
        <GlassSelect
          label="Departure"
          placeholder="Pick a city"
          search="Search cities"
          empty="No city found"
          status={status}
          options={CITIES}
          backdrop={scene}
        />
      )}
    </DemoScene>
  )
}
