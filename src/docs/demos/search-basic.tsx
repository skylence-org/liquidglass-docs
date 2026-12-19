import '@skylence-ai/liquidglass-react/glass.css'
import { File01Icon, UserIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassSearch, type GlassSearchLayer } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// The layers are what the field looks in. Declare them outside the component, or memoise them: the field
// reads the array again when it changes. A layer with `items` is ranked as you type, and the best match
// completes the text (Tab or the right arrow take it). Enter runs the highlighted result through `onAction`.
const LAYERS: GlassSearchLayer[] = [
  {
    value: 'files',
    label: 'Files',
    icon: <HugeiconsIcon icon={File01Icon} />,
    items: [
      { value: 'budget', label: 'Budget 2027.xlsx', description: 'Edited yesterday' },
      { value: 'brief', label: 'Brand brief.pdf', description: 'Edited last week' },
      { value: 'roadmap', label: 'Roadmap.md', description: 'Edited today' },
    ],
  },
  {
    value: 'people',
    label: 'People',
    icon: <HugeiconsIcon icon={UserIcon} />,
    items: [
      { value: 'ada', label: 'Ada Lovelace', description: 'Engineering', keywords: ['analytical'] },
      { value: 'grace', label: 'Grace Hopper', description: 'Compilers' },
      { value: 'barbara', label: 'Barbara Liskov', description: 'Languages' },
    ],
  },
]

export function SearchBasicDemo(): ReactNode {
  const [opened, setOpened] = useState('Nothing opened yet')
  return (
    <div className="flex min-h-[30rem] w-full flex-col items-center justify-start gap-4 rounded-xl bg-stage p-6">
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {opened}
      </p>
      <GlassSearch
        label="Search"
        placeholder="Search"
        layers={LAYERS}
        onAction={(item, layer) => {
          setOpened(`Opened ${item.label} in ${layer.label}`)
        }}
      />
    </div>
  )
}
