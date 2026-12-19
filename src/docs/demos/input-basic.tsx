import '@skylence-ai/liquidglass-react/glass.css'
import { GlassInput } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// A GlassInput is a real <input> in a pill of glass, so `id`, `name`, `type` and `placeholder` are the input's own and a
// <label htmlFor> works as it does anywhere. `size` is `sm`, `md` (the default) or `lg`: 32, 40 or 48 px tall. The field is
// 18rem wide unless a class says otherwise; `w-full` here lets it shrink on a narrow screen.
export function InputBasicDemo(): ReactNode {
  const [typed, setTyped] = useState('Nothing typed yet')
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div className="flex w-full max-w-xs flex-col gap-4">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <div key={size} className="flex flex-col gap-1.5">
            <label htmlFor={`name-${size}`} className="text-body-sm font-medium text-foreground">
              Name ({size})
            </label>
            <GlassInput
              id={`name-${size}`}
              size={size}
              placeholder="Ada Lovelace"
              className="w-full"
              onChange={(event) => {
                setTyped(
                  `${event.currentTarget.id}: ${event.currentTarget.value === '' ? 'empty' : event.currentTarget.value}`,
                )
              }}
            />
          </div>
        ))}
      </div>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {typed}
      </p>
    </div>
  )
}
