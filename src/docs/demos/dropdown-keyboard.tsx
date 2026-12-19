import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const ACTIONS = ['Open', 'Rename', 'Duplicate', 'Move', 'Archive', 'Delete']

// `onOpenChange` says why the menu opened or closed: `trigger`, `escape`, `outside` or `close` (an item was
// chosen). `loop={false}` stops the arrows at the first and last item.
export function DropdownKeyboardDemo(): ReactNode {
  const [last, setLast] = useState('Not opened yet')
  return (
    <div className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassDropdownMenu
        onOpenChange={(open, details) => {
          setLast(open ? 'Open' : `Closed by ${details.reason}`)
        }}
      >
        <GlassDropdownMenuTrigger>Actions</GlassDropdownMenuTrigger>
        <GlassDropdownMenuContent aria-label="Actions" loop={false}>
          {ACTIONS.map((action) => (
            <GlassDropdownMenuItem key={action}>{action}</GlassDropdownMenuItem>
          ))}
        </GlassDropdownMenuContent>
      </GlassDropdownMenu>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {last}
      </p>
    </div>
  )
}
