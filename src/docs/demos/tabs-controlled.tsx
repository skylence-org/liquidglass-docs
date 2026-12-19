import '@skylence-ai/liquidglass-react/glass.css'
import { GlassTabs } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

const OPTIONS = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
]

// The page owns the value when it passes `value` with `onValueChange`: the buttons and the tabs move the same state.
export function TabsControlledDemo(): ReactNode {
  const [value, setValue] = useState('week')
  const at = OPTIONS.findIndex((option) => option.value === value)
  const go = (step: number): void => {
    const next = OPTIONS[at + step]
    if (next !== undefined) setValue(next.value)
  }
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassTabs aria-label="Range" options={OPTIONS} value={value} onValueChange={setValue} />
      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled={at <= 0}
          onClick={() => {
            go(-1)
          }}
          className={BUTTON}
        >
          Previous
        </button>
        <button
          type="button"
          disabled={at >= OPTIONS.length - 1}
          onClick={() => {
            go(1)
          }}
          className={BUTTON}
        >
          Next
        </button>
      </div>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        Showing the {value}
      </p>
    </div>
  )
}
