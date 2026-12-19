import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
  GlassMenuSub,
  GlassMenuSubContent,
  GlassMenuSubTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// A `GlassMenuSub` holds a row and the card it opens beside it. The pointer resting on the row, a click on it, or
// ArrowRight opens the card on its first item; ArrowLeft or Escape closes just the card.
export function DropdownSubmenuDemo(): ReactNode {
  const [chosen, setChosen] = useState('nothing yet')
  const pick = (name: string) => (): void => {
    setChosen(name)
  }
  return (
    <div className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassDropdownMenu>
        <GlassDropdownMenuTrigger>File</GlassDropdownMenuTrigger>
        <GlassDropdownMenuContent aria-label="File">
          <GlassDropdownMenuItem onSelect={pick('New')}>New</GlassDropdownMenuItem>
          <GlassMenuSub>
            <GlassMenuSubTrigger>Share</GlassMenuSubTrigger>
            <GlassMenuSubContent aria-label="Share">
              <GlassDropdownMenuItem onSelect={pick('Share by email')}>Email</GlassDropdownMenuItem>
              <GlassDropdownMenuItem onSelect={pick('Share by link')}>Link</GlassDropdownMenuItem>
              <GlassDropdownMenuItem onSelect={pick('Share by message')}>Message</GlassDropdownMenuItem>
            </GlassMenuSubContent>
          </GlassMenuSub>
          <GlassDropdownMenuSeparator />
          <GlassDropdownMenuItem onSelect={pick('Print')}>Print</GlassDropdownMenuItem>
        </GlassDropdownMenuContent>
      </GlassDropdownMenu>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        Chose: {chosen}
      </p>
    </div>
  )
}
