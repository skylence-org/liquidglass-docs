import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassSwitch } from '@skylence-ai/liquidglass-solid'
import { createSignal, type JSX } from 'solid-js'

// A label and its description focus and toggle the switch: `id` goes to the input and `for` is on the label.
// Controlled: `checked` is yours and `onCheckedChange` hands you the new state.
export function SwitchBasicDemo(): JSX.Element {
  const [on, setOn] = createSignal(true)
  return (
    <div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div class="inline-flex items-center gap-3">
        <GlassSwitch id="notifications" checked={on()} onCheckedChange={setOn} />
        <label for="notifications" class="relative flex cursor-pointer flex-col select-none">
          <span class="text-[13px] font-medium text-foreground">Notifications</span>
          <span class="text-[12px] text-muted-foreground">Banners and sounds</span>
        </label>
      </div>
    </div>
  )
}
