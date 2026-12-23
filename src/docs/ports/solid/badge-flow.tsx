import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassBadge } from '@skylence-ai/liquidglass-solid'
import { For, type JSX } from 'solid-js'

const SPEEDS = [0.2, 0.4, 1]

// `speed` is the loops per second at rest (0.4 by default). Point at the card the badge sits on and it
// flows faster; under reduced motion it stands still, and the label is centred.
export function BadgeFlowDemo(): JSX.Element {
  return (
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div class="flex flex-wrap items-center justify-center gap-4">
        <For each={SPEEDS}>
          {(speed) => (
            <div class="relative rounded-xl border border-border bg-background px-5 py-4 pr-24 text-ui text-foreground">
              speed {speed}
              <GlassBadge speed={speed} class="absolute top-3 right-3">
                Pro
              </GlassBadge>
            </div>
          )}
        </For>
      </div>
    </div>
  )
}
