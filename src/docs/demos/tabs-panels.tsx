import '@skylence-ai/liquidglass-react/glass.css'
import { GlassTabPanel, GlassTabs } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

const OPTIONS = [
  { value: 'files', label: 'Files' },
  { value: 'people', label: 'People' },
  { value: 'history', label: 'History' },
]

const PANEL = 'min-h-24 w-full rounded-lg p-3 text-center text-ui text-muted-foreground'

// Each GlassTabPanel is the panel of the tab with its `value`: only the chosen tab's panel is shown, and the tab and
// the panel name each other for a screen reader. `size` is `sm`, `md` (the default) or `lg`.
export function TabsPanelsDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div className="flex w-full max-w-md flex-col items-center gap-3">
        <GlassTabs aria-label="Library" options={OPTIONS} size="lg" defaultValue="files">
          <GlassTabPanel value="files" className={PANEL}>
            12 files, 3 of them shared.
          </GlassTabPanel>
          <GlassTabPanel value="people" className={PANEL}>
            4 people can edit, 9 can read.
          </GlassTabPanel>
          <GlassTabPanel value="history" className={PANEL}>
            Last changed today at 09:41.
          </GlassTabPanel>
        </GlassTabs>
      </div>
    </div>
  )
}
