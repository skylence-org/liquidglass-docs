import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassCounter, GlassSlider } from '@skylence-ai/liquidglass-solid'
import { createSignal, type JSX } from 'solid-js'

// Controlled: `value` is yours and `onValueChange` hands you the new one. The label and the value above the
// track and the icons beside it are plain markup around the slider: `id` and `for` name it, and GlassCounter
// rolls the digits.
export function SliderBasicDemo(): JSX.Element {
  const [brightness, setBrightness] = createSignal(40)
  return (
    <div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div class="flex w-full max-w-sm flex-col gap-2">
        <div class="flex items-center justify-between px-1 text-[13px] font-medium">
          <label for="brightness" class="text-foreground">
            Brightness
          </label>
          <GlassCounter value={brightness()} follow class="text-muted-foreground" />
        </div>
        <div class="flex items-center gap-4 text-muted-foreground">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            class="size-4 shrink-0"
          >
            <path d="M21 14.5A9.5 9.5 0 1 1 9.5 3 8.5 8.5 0 0 0 21 14.5Z" />
          </svg>
          <GlassSlider id="brightness" value={brightness()} onValueChange={setBrightness} class="flex-1" />
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            class="size-4 shrink-0"
          >
            <circle cx="12" cy="12" r="5" />
            <path d="M12 2v1.5M12 20.5V22M19.1 19.1 18 18M6 6 4.9 4.9M22 12h-1.5M3.5 12H2M19.1 4.9 18 6M6 18l-1.1 1.1" />
          </svg>
        </div>
      </div>
    </div>
  )
}
