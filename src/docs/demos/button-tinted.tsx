import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

// Tinted glass is made of the button's own background class, with the light and shadow of glass
// added to it. It reads no backdrop, so there is nothing to pass but the colour. Top row: your
// colours. Bottom row: the four sizes.
export function ButtonTintedDemo(): ReactNode {
  return (
    <div className="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <GlassButton material="tinted" size="lg" className="bg-blue-600 text-white">
            Continue
          </GlassButton>
          <GlassButton
            material="tinted"
            size="lg"
            className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
          >
            Publish
          </GlassButton>
          <GlassButton material="tinted" size="lg" className="bg-rose-600 text-white">
            Delete
          </GlassButton>
          <GlassButton material="tinted" size="lg" className="border border-black/15 bg-white text-neutral-900">
            Cancel
          </GlassButton>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <GlassButton material="tinted" size="sm" className="bg-emerald-600 text-white">
            Small
          </GlassButton>
          <GlassButton material="tinted" size="md" className="bg-emerald-600 text-white">
            Medium
          </GlassButton>
          <GlassButton material="tinted" size="lg" className="bg-emerald-600 text-white">
            Large
          </GlassButton>
          <GlassButton material="tinted" size="xl" className="bg-emerald-600 text-white">
            Extra large
          </GlassButton>
        </div>
      </div>
    </div>
  )
}
