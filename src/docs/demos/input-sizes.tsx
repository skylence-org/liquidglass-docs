import '@skylence-ai/liquidglass-react/glass.css'
import { GlassInput } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `size` is `sm`, `md` (the default) or `lg`: 32, 40 or 48 px tall. The field is 18rem wide unless a class says
// otherwise; `w-full` here lets it shrink on a narrow screen.
export function InputSizesDemo(): ReactNode {
  const [typed, setTyped] = useState('Nothing typed yet')
  return (
    <DemoScene>
      {(scene) => (
        <>
          <div className="flex w-full max-w-xs flex-col gap-4 px-4">
            {(['sm', 'md', 'lg'] as const).map((size) => (
              <div key={size} className="flex flex-col gap-1.5">
                <label htmlFor={`name-${size}`} className="text-body-sm font-medium text-foreground">
                  Name ({size})
                </label>
                <GlassInput
                  id={`name-${size}`}
                  size={size}
                  placeholder="Ada Lovelace"
                  backdrop={scene}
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
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            {typed}
          </p>
        </>
      )}
    </DemoScene>
  )
}
