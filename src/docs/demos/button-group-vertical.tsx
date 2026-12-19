import '@skylence-ai/liquidglass-react/glass.css'
import { Add01Icon, MinusSignIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassButtonGroupText,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// `orientation="vertical"` stacks the items, and the up and down arrows move between them. `GlassButtonGroupText`
// is text that is not a button, between the items, and `size` is `sm`, `md` or `lg`.
export function ButtonGroupVerticalDemo(): ReactNode {
  const [zoom, setZoom] = useState(100)
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassButtonGroup orientation="vertical" size="lg" aria-label="Zoom">
        <GlassButtonGroupItem
          aria-label="Zoom in"
          disabled={zoom >= 200}
          onClick={() => {
            setZoom(zoom + 25)
          }}
        >
          <HugeiconsIcon icon={Add01Icon} />
        </GlassButtonGroupItem>
        <GlassButtonGroupSeparator />
        <GlassButtonGroupText>{zoom}%</GlassButtonGroupText>
        <GlassButtonGroupSeparator />
        <GlassButtonGroupItem
          aria-label="Zoom out"
          disabled={zoom <= 50}
          onClick={() => {
            setZoom(zoom - 25)
          }}
        >
          <HugeiconsIcon icon={MinusSignIcon} />
        </GlassButtonGroupItem>
      </GlassButtonGroup>
    </div>
  )
}
