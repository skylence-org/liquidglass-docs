import '@skylence-ai/liquidglass-react/glass.css'
import { GlassInput } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const BUTTON =
  'h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background disabled:cursor-default disabled:opacity-40'

// `disabled` on the input, or on a <fieldset> around it, dims the field and takes it out of the tab order. The button
// sits outside the fieldset, so it still works while the fieldset is disabled.
export function InputDisabledDemo(): ReactNode {
  const [locked, setLocked] = useState(true)
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <fieldset disabled={locked} className="flex w-full max-w-xs min-w-0 flex-col gap-4">
        <GlassInput aria-label="First name" defaultValue="Ada" className="w-full" />
        <GlassInput aria-label="Last name" defaultValue="Lovelace" className="w-full" />
      </fieldset>
      <button
        type="button"
        onClick={() => {
          setLocked(!locked)
        }}
        className={BUTTON}
      >
        {locked ? 'Unlock the form' : 'Lock the form'}
      </button>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {locked ? 'The fields are locked' : 'The fields can be edited'}
      </p>
    </div>
  )
}
