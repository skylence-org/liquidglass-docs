import '@skylence-ai/liquidglass-react/glass.css'
import { GlassMenu, GlassMenuCheckboxItem, GlassMenuContent, GlassMenuTrigger } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// A checkbox item flips when it is pressed and the menu stays open, so several can be set in one visit. Here
// the page owns `checked`; `defaultChecked` leaves it to the item.
export function MenuCheckboxDemo(): ReactNode {
  const [bold, setBold] = useState(true)
  const [italic, setItalic] = useState(false)
  const [underline, setUnderline] = useState(false)
  const on = [bold && 'bold', italic && 'italic', underline && 'underline'].filter(Boolean)
  return (
    <DemoScene>
      {(scene) => (
        <>
          <GlassMenu>
            <GlassMenuTrigger backdrop={scene}>Format</GlassMenuTrigger>
            <GlassMenuContent aria-label="Format">
              <GlassMenuCheckboxItem checked={bold} onCheckedChange={setBold}>
                Bold
              </GlassMenuCheckboxItem>
              <GlassMenuCheckboxItem checked={italic} onCheckedChange={setItalic}>
                Italic
              </GlassMenuCheckboxItem>
              <GlassMenuCheckboxItem checked={underline} onCheckedChange={setUnderline}>
                Underline
              </GlassMenuCheckboxItem>
            </GlassMenuContent>
          </GlassMenu>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            Text is {on.length === 0 ? 'plain' : on.join(', ')}
          </p>
        </>
      )}
    </DemoScene>
  )
}
