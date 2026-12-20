import '@skylence-ai/liquidglass-react/glass.css'
import { TextBoldIcon, TextItalicIcon, TextUnderlineIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButtonGroup, GlassButtonGroupItem } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// `selection="multiple"` makes the items toggle buttons (`aria-pressed`). Controlled here: `value` in, `onValueChange` out.
export function ButtonGroupMultipleDemo(): ReactNode {
  const [styles, setStyles] = useState<string[]>(['bold'])
  return (
    <DemoScene>
      {() => (
        <>
          <GlassButtonGroup
            material="tinted"
            selection="multiple"
            value={styles}
            onValueChange={setStyles}
            aria-label="Text style"
          >
            <GlassButtonGroupItem value="bold" reveal="Bold">
              <HugeiconsIcon icon={TextBoldIcon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem value="italic" reveal="Italic">
              <HugeiconsIcon icon={TextItalicIcon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem value="underline" reveal="Underline">
              <HugeiconsIcon icon={TextUnderlineIcon} />
            </GlassButtonGroupItem>
          </GlassButtonGroup>
          <p
            className="absolute bottom-5 h-5 text-ui text-muted-foreground"
            style={{
              fontWeight: styles.includes('bold') ? 700 : 400,
              fontStyle: styles.includes('italic') ? 'italic' : 'normal',
              textDecoration: styles.includes('underline') ? 'underline' : 'none',
            }}
          >
            The quick brown fox
          </p>
        </>
      )}
    </DemoScene>
  )
}
