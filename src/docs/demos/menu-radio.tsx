import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuLabel,
  GlassMenuRadioGroup,
  GlassMenuRadioItem,
  GlassMenuTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// A radio group holds one chosen value (`value` and `onValueChange`, or `defaultValue`). Choosing keeps the menu
// open; `GlassMenuLabel` names the group.
export function MenuRadioDemo(): ReactNode {
  const [align, setAlign] = useState('left')
  return (
    <div className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassMenu>
        <GlassMenuTrigger>Align</GlassMenuTrigger>
        <GlassMenuContent aria-label="Align">
          <GlassMenuLabel>Text align</GlassMenuLabel>
          <GlassMenuRadioGroup value={align} onValueChange={setAlign}>
            <GlassMenuRadioItem value="left">Left</GlassMenuRadioItem>
            <GlassMenuRadioItem value="center">Center</GlassMenuRadioItem>
            <GlassMenuRadioItem value="right">Right</GlassMenuRadioItem>
          </GlassMenuRadioGroup>
        </GlassMenuContent>
      </GlassMenu>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        Aligned: {align}
      </p>
    </div>
  )
}
