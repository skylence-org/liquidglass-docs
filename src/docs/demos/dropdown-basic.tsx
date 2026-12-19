import '@skylence-ai/liquidglass-react/glass.css'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// The button opens a list of items. Pressing one runs its `onSelect` and closes the menu, with focus back on the
// button. A `disabled` item cannot be chosen, `destructive` paints one red, and the content takes a name with
// `aria-label`.
export function DropdownBasicDemo(): ReactNode {
  const [chosen, setChosen] = useState('nothing yet')
  return (
    <div className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassDropdownMenu>
        <GlassDropdownMenuTrigger>Account</GlassDropdownMenuTrigger>
        <GlassDropdownMenuContent aria-label="Account">
          <GlassDropdownMenuItem
            onSelect={() => {
              setChosen('Profile')
            }}
          >
            Profile
          </GlassDropdownMenuItem>
          <GlassDropdownMenuItem disabled>Billing</GlassDropdownMenuItem>
          <GlassDropdownMenuItem
            onSelect={() => {
              setChosen('Settings')
            }}
          >
            Settings
          </GlassDropdownMenuItem>
          <GlassDropdownMenuSeparator />
          <GlassDropdownMenuItem
            destructive
            onSelect={() => {
              setChosen('Sign out')
            }}
          >
            Sign out
          </GlassDropdownMenuItem>
        </GlassDropdownMenuContent>
      </GlassDropdownMenu>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        Chose: {chosen}
      </p>
    </div>
  )
}
