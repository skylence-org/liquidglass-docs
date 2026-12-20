import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassSwitch } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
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
    <DemoScene className="p-6">
      {(scene) => (
        <form onSubmit={submit} className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-4">
            <GlassSwitch id="updates" name="updates" value="yes" />
            <label htmlFor="updates" className="text-body-sm font-medium text-foreground">
              Email me product updates
            </label>
          </div>
          <GlassButton backdrop={scene} type="submit">
            Save
          </GlassButton>
          <p role="status" className="h-5 text-ui text-muted-foreground">
            {sent}
          </p>
        </form>
      )}
    </DemoScene>
  )
}
