import '@skylence-ai/liquidglass-react/glass.css'
import { GlassBadge } from '@skylence-ai/liquidglass-react'
import { useEffect, useState, type ReactNode } from 'react'

// A plain card with one orange badge on its corner. Hover the card: the text flows faster.
export function BadgeBasicDemo(): ReactNode {
  // The month we are in, in the visitor's language. Set after mount: a prerendered page may be months old, so the
  // server renders a fixed English month.
  const [month, setMonth] = useState('December')
  useEffect(() => {
    setMonth(new Intl.DateTimeFormat(undefined, { month: 'long' }).format(new Date()))
  }, [])

  return (
    <div className="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
      <div className="relative w-full max-w-xs rounded-[28px] border border-neutral-950/15 p-6 dark:border-white/20">
        <p className="font-display text-2xl text-neutral-950 dark:text-white">{month}</p>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          Sliders, switches and checkboxes, now in liquid glass.
        </p>
        <GlassBadge color="#ea580c" className="absolute -top-2.5 -right-2.5">
          New
        </GlassBadge>
      </div>
    </div>
  )
}
