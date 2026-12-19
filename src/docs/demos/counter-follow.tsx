import '@skylence-ai/liquidglass-react/glass.css'
import { GlassCounter } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

// By default the drums always turn onward, like a counter. `follow` turns them the way the value went, up
// or down, like a readout.
export function CounterFollowDemo(): ReactNode {
  const [value, setValue] = useState(50)
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-5 rounded-xl bg-stage p-6">
      <div className="flex items-start gap-12">
        <div className="flex flex-col items-center gap-2">
          <GlassCounter value={value} className="text-4xl font-semibold text-foreground" />
          <span className="text-ui text-muted-foreground">Onward</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <GlassCounter value={value} follow className="text-4xl font-semibold text-foreground" />
          <span className="text-ui text-muted-foreground">Follow</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled={value < 10}
          onClick={() => {
            setValue(value - 10)
          }}
          className={BUTTON}
        >
          Down 10
        </button>
        <button
          type="button"
          onClick={() => {
            setValue(value + 10)
          }}
          className={BUTTON}
        >
          Up 10
        </button>
      </div>
    </div>
  )
}
