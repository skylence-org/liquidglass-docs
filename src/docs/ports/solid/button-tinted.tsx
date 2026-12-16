import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassButton } from '@skylence-ai/liquidglass-solid'
import type { JSX } from 'solid-js'

// Tinted glass is made of the button's own background class, with the light and shadow of glass
// added to it. It reads no backdrop, so there is nothing to pass but the colour. Top row: your
// colours. Bottom row: the four sizes.
export function ButtonTintedDemo(): JSX.Element {
  return (
    <div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div class="flex flex-col items-center gap-10">
        <div class="flex flex-wrap items-center justify-center gap-3">
          <GlassButton size="lg" material="tinted" class="bg-blue-600 text-white">Continue</GlassButton>
          <GlassButton
            size="lg"
            material="tinted"
            class="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
          >
            Publish
          </GlassButton>
          <GlassButton size="lg" material="tinted" class="bg-rose-600 text-white">Delete</GlassButton>
          <GlassButton
            size="lg"
            material="tinted"
            class="border border-black/15 bg-white text-neutral-900"
          >
            Cancel
          </GlassButton>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-3">
          <GlassButton size="sm" material="tinted" class="bg-emerald-600 text-white">Small</GlassButton>
          <GlassButton size="md" material="tinted" class="bg-emerald-600 text-white">Medium</GlassButton>
          <GlassButton size="lg" material="tinted" class="bg-emerald-600 text-white">Large</GlassButton>
          <GlassButton size="xl" material="tinted" class="bg-emerald-600 text-white">Extra large</GlassButton>
        </div>
      </div>
    </div>
  )
}
