import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassCheckbox } from '@skylence-ai/liquidglass-solid'
import { createSignal, type JSX } from 'solid-js'

// Controlled: `checked` is yours and `onCheckedChange` hands you the new state.
export function CheckboxControlledDemo(): JSX.Element {
  const [news, setNews] = createSignal(true)
  return (
    <div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-3">
      <GlassCheckbox id="news" checked={news()} onCheckedChange={setNews} />
      <label for="news" class="w-40 text-body-sm font-medium text-foreground">
        Newsletter {news() ? 'on' : 'off'}
      </label>
    </div>
  )
}
