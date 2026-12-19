import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSelect } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

const SIZES = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
]

// The page owns `value`, so the buttons and the list change the same state. `''` is the value that means nothing
// is chosen, and the placeholder comes back.
export function SelectControlledDemo(): ReactNode {
  const [size, setSize] = useState('medium')
  return (
    <div className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassSelect
        label="Size"
        placeholder="Pick a size"
        options={SIZES}
        value={size}
        className="w-full max-w-xs"
        onValueChange={setSize}
      />
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => {
            setSize('large')
          }}
          className={BUTTON}
        >
          Large
        </button>
        <button
          type="button"
          onClick={() => {
            setSize('')
          }}
          className={BUTTON}
        >
          Clear
        </button>
      </div>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        Value: {size === '' ? 'nothing chosen' : size}
      </p>
    </div>
  )
}
