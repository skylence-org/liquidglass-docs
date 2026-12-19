import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// `asChild` puts the trigger's behaviour (the open and shut, `aria-haspopup`, `aria-expanded`, the arrow keys) on
// your own element instead of a glass button.
export function DropdownAsChildDemo(): ReactNode {
  const [chosen, setChosen] = useState('nothing yet')
  const pick = (name: string) => (): void => {
    setChosen(name)
  }
  return (
    <div className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassDropdownMenu>
        <GlassDropdownMenuTrigger asChild>
          <button
            type="button"
            className="h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background"
          >
            Sort by
          </button>
        </GlassDropdownMenuTrigger>
        <GlassDropdownMenuContent aria-label="Sort by">
          <GlassDropdownMenuItem onSelect={pick('Name')}>Name</GlassDropdownMenuItem>
          <GlassDropdownMenuItem onSelect={pick('Date')}>Date</GlassDropdownMenuItem>
          <GlassDropdownMenuItem onSelect={pick('Size')}>Size</GlassDropdownMenuItem>
        </GlassDropdownMenuContent>
      </GlassDropdownMenu>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        Sorted by: {chosen}
      </p>
    </div>
  )
}
