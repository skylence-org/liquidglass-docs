import '@skylence-ai/liquidglass-react/glass.css'
import { File01Icon, UserIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButton, GlassSearch, type GlassSearchLayer } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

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

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Each result list opens over what lies under the field, so the field is the last thing in the stage.
// The text and the layer are yours when you pass `query` and `layer` (`null`: every layer), and the field asks
// for a change through `onQueryChange` and `onLayerChange`.
export function SearchControlledDemo(): ReactNode {
  const [query, setQuery] = useState('')
  const [layer, setLayer] = useState<string | null>(null)
  return (
    <DemoScene className="min-h-[30rem]">
      {(scene) => (
        <>
          <p role="status" className="absolute top-5 h-5 text-ui text-muted-foreground">
            {query === '' ? 'Empty' : `"${query}"`} in {layer ?? 'every layer'}
          </p>
          <div className="flex w-full max-w-md flex-col items-center gap-4 px-4">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <GlassButton
                backdrop={scene}
                tint={0.2}
                disabled={query === ''}
                onClick={() => {
                  setQuery('')
                }}
              >
                Clear
              </GlassButton>
              <GlassButton
                backdrop={scene}
                tint={0.2}
                onClick={() => {
                  setLayer(layer === 'people' ? null : 'people')
                }}
              >
                {layer === 'people' ? 'All layers' : 'People only'}
              </GlassButton>
            </div>
            <GlassSearch
              label="Search"
              placeholder="Search"
              layers={LAYERS}
              backdrop={scene}
              className="w-full"
              query={query}
              onQueryChange={setQuery}
              layer={layer}
              onLayerChange={setLayer}
            />
          </div>
        </>
      )}
    </DemoScene>
  )
}
