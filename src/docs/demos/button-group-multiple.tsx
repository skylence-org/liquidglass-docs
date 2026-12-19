import '@skylence-ai/liquidglass-react/glass.css'
import { TextBoldIcon, TextItalicIcon, TextUnderlineIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButtonGroup, GlassButtonGroupItem } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// `selection="multiple"` makes the items toggle buttons (`aria-pressed`). Here the group is controlled: it
// shows the `value` you pass, and asks for a change through `onValueChange`.
export function ButtonGroupMultipleDemo(): ReactNode {
  const [styles, setStyles] = useState<string[]>(['bold'])
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassButtonGroup selection="multiple" value={styles} onValueChange={setStyles} aria-label="Text style">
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
        role="status"
        className="h-5 text-ui text-muted-foreground"
        style={{
          fontWeight: styles.includes('bold') ? 700 : 400,
          fontStyle: styles.includes('italic') ? 'italic' : 'normal',
          textDecoration: styles.includes('underline') ? 'underline' : 'none',
        }}
      >
        The quick brown fox
      </p>
    </div>
  )
}
