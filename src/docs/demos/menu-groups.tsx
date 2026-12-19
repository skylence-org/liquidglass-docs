import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuGroup,
  GlassMenuItem,
  GlassMenuLabel,
  GlassMenuSeparator,
  GlassMenuTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// `GlassMenuGroup` and `GlassMenuLabel` name a run of items, and `GlassMenuSeparator` draws a line between runs.
export function MenuGroupsDemo(): ReactNode {
  const [chosen, setChosen] = useState('nothing yet')
  const pick = (name: string) => (): void => {
    setChosen(name)
  }
  return (
    <div className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassMenu>
        <GlassMenuTrigger>Share</GlassMenuTrigger>
        <GlassMenuContent aria-label="Share">
          <GlassMenuGroup>
            <GlassMenuLabel>Send</GlassMenuLabel>
            <GlassMenuItem onSelect={pick('Email')}>Email</GlassMenuItem>
            <GlassMenuItem onSelect={pick('Message')}>Message</GlassMenuItem>
          </GlassMenuGroup>
          <GlassMenuSeparator />
          <GlassMenuGroup>
            <GlassMenuLabel>Export</GlassMenuLabel>
            <GlassMenuItem onSelect={pick('PDF')}>PDF</GlassMenuItem>
            <GlassMenuItem onSelect={pick('Image')}>Image</GlassMenuItem>
          </GlassMenuGroup>
        </GlassMenuContent>
      </GlassMenu>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        Chose: {chosen}
      </p>
    </div>
  )
}
