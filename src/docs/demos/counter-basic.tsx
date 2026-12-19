import '@skylence-ai/liquidglass-react/glass.css'
import { GlassCounter } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const STEP =
  'h-9 w-9 cursor-pointer rounded-full bg-foreground text-body font-medium text-background disabled:cursor-default disabled:opacity-40'

// `value` is the number shown. Its digits roll to each new one, up or down, and only the digits that change move.
export function CounterBasicDemo(): ReactNode {
  const [count, setCount] = useState(7)
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-5 rounded-xl bg-stage p-6">
      <GlassCounter value={count} className="text-4xl font-semibold text-foreground" />
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Decrease"
          disabled={count === 0}
          onClick={() => {
            setCount(count - 1)
          }}
          className={STEP}
        >
          −
        </button>
        <button
          type="button"
          aria-label="Increase"
          onClick={() => {
            setCount(count + 1)
          }}
          className={STEP}
        >
          +
        </button>
      </div>
    </div>
  )
}
