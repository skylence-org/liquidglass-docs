import '@skylence-ai/liquidglass-react/glass.css'
import { Copy01Icon, Delete02Icon, Share08Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButtonGroup, GlassButtonGroupItem } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// Items are plain buttons inside one body of glass: point at any of them and the whole body swells. The
// group is a toolbar with one tab stop, and the arrow keys, Home and End move between its items. `reveal`
// is the word of an icon: it comes in beside the icon under the pointer or the focus, and is the
// button's `aria-label` too.
export function ButtonGroupActionsDemo(): ReactNode {
  const [done, setDone] = useState('Nothing done yet')
  const item = (word: string, icon: typeof Copy01Icon): ReactNode => (
    <GlassButtonGroupItem
      reveal={word}
      onClick={() => {
        setDone(`${word} pressed`)
      }}
    >
      <HugeiconsIcon icon={icon} />
    </GlassButtonGroupItem>
  )
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassButtonGroup aria-label="File actions">
        {item('Copy', Copy01Icon)}
        {item('Share', Share08Icon)}
        {item('Delete', Delete02Icon)}
      </GlassButtonGroup>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {done}
      </p>
    </div>
  )
}
