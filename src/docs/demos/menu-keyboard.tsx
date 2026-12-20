import '@skylence-ai/liquidglass-react/glass.css'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const ACTIONS = ['Open', 'Rename', 'Duplicate', 'Move', 'Archive', 'Delete']

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `onOpenChange` says why the menu opened or closed: `trigger`, `escape`, `outside` or `close` (an item was
// chosen). The arrows go round from the last item to the first, as `loop` is on by default.
export function MenuKeyboardDemo(): ReactNode {
  const [last, setLast] = useState('Not opened yet')
  return (
    <DemoScene>
      {(scene) => (
        <>
          <GlassMenu
            onOpenChange={(open, details) => {
              setLast(open ? 'Open' : `Closed by ${details.reason}`)
            }}
          >
            <GlassMenuTrigger backdrop={scene}>Actions</GlassMenuTrigger>
            <GlassMenuContent aria-label="Actions">
              {ACTIONS.map((action) => (
                <GlassMenuItem key={action}>{action}</GlassMenuItem>
              ))}
            </GlassMenuContent>
          </GlassMenu>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            {last}
          </p>
        </>
      )}
    </DemoScene>
  )
}
