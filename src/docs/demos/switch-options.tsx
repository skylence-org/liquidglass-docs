import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSwitch } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

const COLORS = ['#3291FF', '#30d158', '#ff9f0a', '#bf5af2']

// `size` is the track's height: sm 22, md 28 (the default) or lg 36 px. `color` is the track
// while on, a hex, rgb() or named colour (not a CSS variable).
export function SwitchOptionsDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 flex-col gap-8">
      <div className="flex items-center gap-6 sm:gap-10">
        <GlassSwitch size="sm" defaultChecked aria-label="Small" />
        <GlassSwitch size="md" defaultChecked aria-label="Medium" />
        <GlassSwitch size="lg" defaultChecked aria-label="Large" />
      </div>
      <div className="grid grid-cols-2 justify-items-center gap-x-10 gap-y-6 sm:grid-cols-4">
        {COLORS.map((color) => (
          <GlassSwitch key={color} color={color} defaultChecked aria-label={color} />
        ))}
      </div>
    </div>
  )
}
