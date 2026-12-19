import '@skylence-ai/liquidglass-react/glass.css'
import { GlassCheckbox } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// Controlled: `checked` is yours and `onCheckedChange` hands you the new state.
export function CheckboxControlledDemo(): ReactNode {
  const [news, setNews] = useState(true)
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-3">
      <GlassCheckbox id="news" checked={news} onCheckedChange={setNews} />
      <label htmlFor="news" className="w-40 text-body-sm font-medium text-foreground">
        Newsletter {news ? 'on' : 'off'}
      </label>
    </div>
  )
}
