import '@skylence-ai/liquidglass-react/glass.css'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const ACTIONS = ['Open', 'Rename', 'Duplicate', 'Move', 'Archive', 'Delete']

// `onOpenChange` says why the menu opened or closed: `trigger`, `escape`, `outside` or `close` (an item was
// chosen). The arrows go round from the last item to the first, as `loop` is on by default.
export function MenuKeyboardDemo(): ReactNode {
  const [last, setLast] = useState('Not opened yet')
  return (
    <div className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassMenu
        onOpenChange={(open, details) => {
          setLast(open ? 'Open' : `Closed by ${details.reason}`)
        }}
      >
        <GlassMenuTrigger>Actions</GlassMenuTrigger>
        <GlassMenuContent aria-label="Actions">
          {ACTIONS.map((action) => (
            <GlassMenuItem key={action}>{action}</GlassMenuItem>
          ))}
        </GlassMenuContent>
      </GlassMenu>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {last}
      </p>
    </div>
  )
}
