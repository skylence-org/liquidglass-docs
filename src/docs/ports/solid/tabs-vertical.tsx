import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassTabPanel, GlassTabs } from '@skylence-ai/liquidglass-solid'
import type { JSX } from 'solid-js'

const OPTIONS = [
  { value: 'profile', label: 'Profile' },
  { value: 'security', label: 'Security' },
  { value: 'alerts', label: 'Alerts' },
]

const PANEL = 'min-h-24 min-w-0 flex-1 rounded-lg p-3 text-ui text-muted-foreground'

// `orientation="vertical"` stacks the tabs and moves with the up and down arrows. GlassTabs renders the tab
// list and then its panels, so a flex row around it puts the panels beside the list.
export function TabsVerticalDemo(): JSX.Element {
  return (
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div class="flex w-full max-w-md items-start gap-4">
        <GlassTabs aria-label="Account" options={OPTIONS} orientation="vertical" defaultValue="profile">
          <GlassTabPanel value="profile" class={PANEL}>
            Your name, photo and the address you sign in with.
          </GlassTabPanel>
          <GlassTabPanel value="security" class={PANEL}>
            Your password and the devices that are signed in.
          </GlassTabPanel>
          <GlassTabPanel value="alerts" class={PANEL}>
            What we email you, and how often.
          </GlassTabPanel>
        </GlassTabs>
      </div>
    </div>
  )
}
