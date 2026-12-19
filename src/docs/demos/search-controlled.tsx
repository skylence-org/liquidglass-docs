import '@skylence-ai/liquidglass-react/glass.css'
import { File01Icon, UserIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassSearch, type GlassSearchLayer } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

const LAYERS: GlassSearchLayer[] = [
  {
    value: 'files',
    label: 'Files',
    icon: <HugeiconsIcon icon={File01Icon} />,
    items: [
      { value: 'report', label: 'Report.pdf' },
      { value: 'roadmap', label: 'Roadmap.md' },
    ],
  },
  {
    value: 'people',
    label: 'People',
    icon: <HugeiconsIcon icon={UserIcon} />,
    items: [
      { value: 'rosa', label: 'Rosa Parks' },
      { value: 'ravi', label: 'Ravi Shankar' },
    ],
  },
]

// Each result list opens over what lies under the field, so the field is the last thing in the stage.
// The text and the layer are yours when you pass `query` and `layer` (`null`: every layer), and the field asks
// for a change through `onQueryChange` and `onLayerChange`.
export function SearchControlledDemo(): ReactNode {
  const [query, setQuery] = useState('')
  const [layer, setLayer] = useState<string | null>(null)
  return (
    <div className="flex min-h-[30rem] w-full flex-col items-center justify-start gap-4 rounded-xl bg-stage p-6">
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {query === '' ? 'Empty' : `"${query}"`} in {layer ?? 'every layer'}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          disabled={query === ''}
          onClick={() => {
            setQuery('')
          }}
          className={BUTTON}
        >
          Clear
        </button>
        <button
          type="button"
          onClick={() => {
            setLayer(layer === 'people' ? null : 'people')
          }}
          className={BUTTON}
        >
          {layer === 'people' ? 'All layers' : 'People only'}
        </button>
      </div>
      <GlassSearch
        label="Search"
        placeholder="Search"
        layers={LAYERS}
        query={query}
        onQueryChange={setQuery}
        layer={layer}
        onLayerChange={setLayer}
      />
    </div>
  )
}
