import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuShortcut,
  GlassMenuTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// A menu opens against its button, lined up with the button's start. Each item says it was chosen through
// `onSelect` and the menu closes, with focus back on the button. `GlassMenuShortcut` writes the keys at the end of
// a row, `disabled` takes an item out of reach and `destructive` paints it red.
export function MenuActionsDemo(): ReactNode {
  const [chosen, setChosen] = useState('nothing yet')
  const pick = (name: string) => (): void => {
    setChosen(name)
  }
  return (
    <div className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassMenu>
        <GlassMenuTrigger>Edit</GlassMenuTrigger>
        <GlassMenuContent aria-label="Edit">
          <GlassMenuItem disabled>Undo</GlassMenuItem>
          <GlassMenuItem onSelect={pick('Copy')}>
            Copy
            <GlassMenuShortcut>⌘C</GlassMenuShortcut>
          </GlassMenuItem>
          <GlassMenuItem onSelect={pick('Cut')}>
            Cut
            <GlassMenuShortcut>⌘X</GlassMenuShortcut>
          </GlassMenuItem>
          <GlassMenuItem onSelect={pick('Paste')}>
            Paste
            <GlassMenuShortcut>⌘V</GlassMenuShortcut>
          </GlassMenuItem>
          <GlassMenuSeparator />
          <GlassMenuItem destructive onSelect={pick('Delete')}>
            Delete
          </GlassMenuItem>
        </GlassMenuContent>
      </GlassMenu>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        Chose: {chosen}
      </p>
    </div>
  )
}
