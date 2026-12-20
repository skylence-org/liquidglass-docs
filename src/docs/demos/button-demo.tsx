import '@skylence-ai/liquidglass-react/glass.css'
import { PlayIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButton } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Clear glass bends whatever sits behind it: here, only a fine grid centred on the glass, on the
// stage's own colour. Watch its lines bend at the rim. The button is a real <button>: the pointer,
// focus, Space and Enter are the browser's, and the glass answers them.
export function ButtonDemo(): ReactNode {
  return (
    <DemoScene>
      {(scene) => (
        <GlassButton backdrop={scene} size="xl" tint={0} icon={<HugeiconsIcon icon={PlayIcon} />} iconPosition="start">
          Play
        </GlassButton>
      )}
    </DemoScene>
  )
}
