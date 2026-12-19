import '@skylence-ai/liquidglass-react/glass.css'
import { GlassBadge } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

const PEOPLE: [initials: string, name: string, colour: string, status: string][] = [
  ['AL', 'Ada', '#22c55e', 'Online'],
  ['GH', 'Grace', '#f59e0b', 'Away'],
  ['LT', 'Linus', '#a1a1aa', 'Offline'],
]

// A `dot` has no text, so it is hidden from assistive technology unless you name it with `aria-label`: each
// one here says the status. It sits on the corner of its positioned parent, and `color` is the dot's colour.
export function BadgeDotDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div className="flex items-center justify-center gap-6">
        {PEOPLE.map(([initials, name, colour, status]) => (
          <div key={name} className="flex flex-col items-center gap-2">
            <div className="relative">
              <div className="flex size-12 items-center justify-center rounded-full bg-muted text-ui font-medium text-foreground">
                {initials}
              </div>
              <GlassBadge variant="dot" color={colour} aria-label={status} className="absolute right-0 bottom-0" />
            </div>
            <span className="text-caption text-muted-foreground">{name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
