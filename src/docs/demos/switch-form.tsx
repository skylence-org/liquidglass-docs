import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSwitch } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'

// A switch in a form: `name` and `value` submit while it is on, as a checkbox's do, and the
// label focuses and toggles it.
export function SwitchFormDemo(): ReactNode {
  const [sent, setSent] = useState('Not sent yet')
  const submit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get('updates')
    setSent(typeof value === 'string' ? `Sent updates=${value}` : 'Sent nothing: the switch is off')
  }
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
      <form onSubmit={submit} className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-4">
          <GlassSwitch id="updates" name="updates" value="yes" />
          <label htmlFor="updates" className="text-body-sm font-medium text-foreground">
            Email me product updates
          </label>
        </div>
        <button
          type="submit"
          className="h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background"
        >
          Save
        </button>
        <p role="status" className="h-5 text-ui text-muted-foreground">
          {sent}
        </p>
      </form>
    </div>
  )
}
