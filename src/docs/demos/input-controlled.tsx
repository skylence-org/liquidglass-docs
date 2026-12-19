import '@skylence-ai/liquidglass-react/glass.css'
import { GlassInput } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

// The page owns the text when it passes `value` with `onChange`. The clear button inside the field and the buttons
// below it all change the same state.
export function InputControlledDemo(): ReactNode {
  const [value, setValue] = useState('Liquid')
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div className="flex w-full max-w-xs flex-col items-center gap-4">
        <GlassInput
          aria-label="Title"
          placeholder="Title"
          value={value}
          onChange={(event) => {
            setValue(event.currentTarget.value)
          }}
          className="w-full"
        />
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setValue('Liquid glass')
            }}
            className={BUTTON}
          >
            Fill in
          </button>
          <button
            type="button"
            disabled={value === ''}
            onClick={() => {
              setValue('')
            }}
            className={BUTTON}
          >
            Empty
          </button>
        </div>
      </div>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {value.length} {value.length === 1 ? 'character' : 'characters'}
      </p>
    </div>
  )
}
