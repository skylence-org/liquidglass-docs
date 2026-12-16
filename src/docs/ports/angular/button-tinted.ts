import { ChangeDetectionStrategy, Component } from '@angular/core'
import { GlassButton } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

// Tinted glass is made of the button's own background class, with the light and shadow of glass
// added to it. It reads no backdrop, so there is nothing to pass but the colour. Top row: your
// colours. Bottom row: the four sizes.
@Component({
  selector: 'app-button-tinted-demo',
  imports: [GlassButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div class="flex flex-col items-center gap-10">
        <div class="flex flex-wrap items-center justify-center gap-3">
          <button lgGlassButton size="lg" material="tinted" class="bg-blue-600 text-white">Continue</button>
          <button
            lgGlassButton
            size="lg"
            material="tinted"
            class="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
          >
            Publish
          </button>
          <button lgGlassButton size="lg" material="tinted" class="bg-rose-600 text-white">Delete</button>
          <button
            lgGlassButton
            size="lg"
            material="tinted"
            class="border border-black/15 bg-white text-neutral-900"
          >
            Cancel
          </button>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-3">
          <button lgGlassButton size="sm" material="tinted" class="bg-emerald-600 text-white">Small</button>
          <button lgGlassButton size="md" material="tinted" class="bg-emerald-600 text-white">Medium</button>
          <button lgGlassButton size="lg" material="tinted" class="bg-emerald-600 text-white">Large</button>
          <button
            lgGlassButton
            size="xl"
            material="tinted"
            class="bg-emerald-600 text-white"
          >
            Extra large
          </button>
        </div>
      </div>
    </div>
  `,
})
export class ButtonTintedDemo {}
