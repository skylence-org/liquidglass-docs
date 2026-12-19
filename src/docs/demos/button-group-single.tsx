import '@skylence-ai/liquidglass-react/glass.css'
import { TextAlignLeftIcon, TextAlignCenterIcon, TextAlignRightIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// `selection="single"` makes the items a radio group: one is picked, and the arrow keys pick as they move.
// Each item has a `value`; the group keeps the pick itself, from `defaultValue`, and `onValueChange` tells
// you of it.
export function ButtonGroupSingleDemo(): ReactNode {
  const [align, setAlign] = useState('left')
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassButtonGroup
        selection="single"
        defaultValue={['left']}
        onValueChange={(value) => {
          setAlign(value[0] ?? 'none')
        }}
        aria-label="Alignment"
      >
        <GlassButtonGroupItem value="left" reveal="Left">
          <HugeiconsIcon icon={TextAlignLeftIcon} />
        </GlassButtonGroupItem>
        <GlassButtonGroupSeparator />
        <GlassButtonGroupItem value="center" reveal="Center">
          <HugeiconsIcon icon={TextAlignCenterIcon} />
        </GlassButtonGroupItem>
        <GlassButtonGroupSeparator />
        <GlassButtonGroupItem value="right" reveal="Right">
          <HugeiconsIcon icon={TextAlignRightIcon} />
        </GlassButtonGroupItem>
      </GlassButtonGroup>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        Aligned {align}
      </p>
    </div>
  )
}
