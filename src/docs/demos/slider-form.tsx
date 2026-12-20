import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassSlider } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// A slider in a form: `name` submits its value as a number input's does.
export function SliderFormDemo(): ReactNode {
  const [sent, setSent] = useState('Not sent yet')
  const submit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get('volume')
    setSent(typeof value === 'string' ? `Sent volume=${value}` : 'Sent nothing')
  }
  return (
    <DemoScene className="p-6">
      {(scene) => (
        <form onSubmit={submit} className="flex w-full max-w-sm flex-col items-center gap-4">
          <GlassSlider label="Volume" showValue name="volume" defaultValue={25} className="w-full" />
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
