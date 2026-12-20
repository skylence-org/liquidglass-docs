import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassDateReel } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `name` makes a hidden input that carries the ISO value into the form. Until a reel is turned the picker has no value
// (it only starts at now), so the form sends an empty one; give it a `defaultValue` to send one from the start.
export function DateReelFormDemo(): ReactNode {
  const [sent, setSent] = useState('Not sent yet')
  const submit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const starts = new FormData(event.currentTarget).get('starts')
    setSent(typeof starts === 'string' && starts !== '' ? `Sent starts=${starts}` : 'Sent nothing: no reel was turned')
  }
  return (
    <DemoScene className="flex-col gap-4 p-6 max-sm:min-h-96">
      {(scene) => (
        <form onSubmit={submit} className="flex flex-col items-center gap-4">
          <GlassDateReel aria-label="Starts" name="starts" />
          <GlassButton backdrop={scene} type="submit">
            Schedule
          </GlassButton>
          <p role="status" className="h-5 text-ui text-muted-foreground">
            {sent}
          </p>
        </form>
      )}
    </DemoScene>
  )
}
