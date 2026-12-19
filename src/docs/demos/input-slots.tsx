import '@skylence-ai/liquidglass-react/glass.css'
import { UserIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassInput } from '@skylence-ai/liquidglass-react'
import type { ReactNode } from 'react'

// `start` and `end` sit beside the text (an icon, `https://`, `.com`) and pressing one focuses the field. A button that
// empties the field shows while it has text; `clearable={false}` leaves it out and `clearLabel` names it for your language.
export function InputSlotsDemo(): ReactNode {
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center rounded-xl bg-stage p-6">
      <div className="flex w-full max-w-xs flex-col gap-4">
        <GlassInput
          aria-label="Username"
          placeholder="Username"
          defaultValue="ada"
          start={<HugeiconsIcon icon={UserIcon} />}
          className="w-full"
        />
        <GlassInput
          aria-label="Website"
          placeholder="example"
          defaultValue="liquidglass"
          start="https://"
          end=".com"
          className="w-full"
        />
        <GlassInput
          aria-label="Nickname, with no clear button"
          placeholder="No clear button"
          clearable={false}
          className="w-full"
        />
      </div>
    </div>
  )
}
