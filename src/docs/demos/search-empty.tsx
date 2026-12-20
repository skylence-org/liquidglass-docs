import '@skylence-ai/liquidglass-react/glass.css'
import { Home01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassSearch, type GlassSearchLayer } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const LAYERS: GlassSearchLayer[] = [
  {
    value: 'rooms',
    label: 'Rooms',
    icon: <HugeiconsIcon icon={Home01Icon} />,
    items: [
      { value: 'kitchen', label: 'Kitchen' },
      { value: 'bedroom', label: 'Bedroom' },
      { value: 'garden', label: 'Garden' },
    ],
  },
]

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `empty` is what the list shows when nothing matches (`No results` by default): any node. Type "attic".
export function SearchEmptyDemo(): ReactNode {
  return (
    <DemoScene>
      {(scene) => (
        <GlassSearch
          label="Find a room"
          placeholder="Find a room"
          layers={LAYERS}
          backdrop={scene}
          className="w-[calc(100%-2rem)] max-w-md"
          empty={<span className="text-muted-foreground">No room by that name. Try the kitchen.</span>}
        />
      )}
    </DemoScene>
  )
}
