import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassBadge } from '@skylence-ai/liquidglass-solid'
import { For, type JSX } from 'solid-js'

const PEOPLE: [initials: string, name: string, colour: string, status: string][] = [
  ['AL', 'Ada', '#22c55e', 'Online'],
  ['GH', 'Grace', '#f59e0b', 'Away'],
  ['LT', 'Linus', '#a1a1aa', 'Offline'],
]

// A `dot` has no text, so it is hidden from assistive technology unless you name it with `aria-label`: each
// one here says the status. It sits on the corner of its positioned parent, and `color` is the dot's colour.
export function BadgeDotDemo(): JSX.Element {
  return (
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div class="flex items-center justify-center gap-6">
        <For each={PEOPLE}>
          {([initials, name, colour, status]) => (
            <div class="flex flex-col items-center gap-2">
              <div class="relative">
                <div class="flex size-12 items-center justify-center rounded-full bg-muted text-ui font-medium text-foreground">
                  {initials}
                </div>
                <GlassBadge variant="dot" color={colour} aria-label={status} class="absolute right-0 bottom-0" />
              </div>
              <span class="text-caption text-muted-foreground">{name}</span>
            </div>
          )}
        </For>
      </div>
    </div>
  )
}
