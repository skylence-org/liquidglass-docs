import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const ACTIONS = ['Open', 'Rename', 'Duplicate', 'Move', 'Archive', 'Delete']

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `onOpenChange` says why the menu opened or closed: `trigger`, `escape`, `outside` or `close` (an item was
// chosen). `loop={false}` stops the arrows at the first and last item.
export function DropdownKeyboardDemo(): ReactNode {
  const [last, setLast] = useState('Not opened yet')
  return (
    <DemoScene>
      {(scene) => (
        <>
          <GlassDropdownMenu
            onOpenChange={(open, details) => {
              setLast(open ? 'Open' : `Closed by ${details.reason}`)
            }}
          >
            <GlassDropdownMenuTrigger backdrop={scene}>Actions</GlassDropdownMenuTrigger>
            <GlassDropdownMenuContent aria-label="Actions" loop={false}>
              {ACTIONS.map((action) => (
                <GlassDropdownMenuItem key={action}>{action}</GlassDropdownMenuItem>
              ))}
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            {last}
          </p>
        </>
      )}
    </DemoScene>
  )
}
