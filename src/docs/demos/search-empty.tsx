import '@skylence-ai/liquidglass-react/glass.css'
import { Home01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassSearch, type GlassSearchLayer } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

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

// `empty` is what the list shows when nothing matches (`No results` by default): any node. Type "attic".
export function SearchEmptyDemo(): ReactNode {
  return (
    <div className="flex min-h-80 w-full flex-col items-center justify-start gap-4 rounded-xl bg-stage p-6">
      <GlassSearch
        label="Find a room"
        placeholder="Find a room"
        layers={LAYERS}
        empty={<span className="text-muted-foreground">No room by that name. Try the kitchen.</span>}
      />
    </div>
  )
}
