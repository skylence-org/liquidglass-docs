import '@skylence-ai/liquidglass-react/glass.css'
import { SlidersHorizontalIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  GlassMenu,
  GlassMenuCheckboxItem,
  GlassMenuContent,
  GlassMenuGroup,
  GlassMenuItem,
  GlassMenuLabel,
  GlassMenuRadioGroup,
  GlassMenuRadioItem,
  GlassMenuSeparator,
  GlassMenuShortcut,
  GlassMenuTrigger,
} from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// A view menu: options that stay on (checkbox items), one choice among a few (radio items), a label over each
// group (`GlassMenuGroup`, `GlassMenuLabel`), a line between runs and a shortcut at the end of an action. Checking
// an option keeps the menu open; the action closes it.
export function MenuGroupsDemo(): ReactNode {
  const [sidebar, setSidebar] = useState(true)
  const [preview, setPreview] = useState(false)
  const [sort, setSort] = useState('name')
  return (
    <DemoScene className="min-h-[38rem]" rows={11}>
      {(scene) => (
        <>
          <GlassMenu>
            <GlassMenuTrigger backdrop={scene} className="h-12 text-[15px]">
              <HugeiconsIcon icon={SlidersHorizontalIcon} />
              View
            </GlassMenuTrigger>
            <GlassMenuContent aria-label="View" align="center" className="min-w-56">
              <GlassMenuGroup>
                <GlassMenuLabel>Show</GlassMenuLabel>
                <GlassMenuCheckboxItem checked={sidebar} onCheckedChange={setSidebar}>
                  Sidebar
                </GlassMenuCheckboxItem>
                <GlassMenuCheckboxItem checked={preview} onCheckedChange={setPreview}>
                  Preview
                </GlassMenuCheckboxItem>
              </GlassMenuGroup>
              <GlassMenuSeparator />
              <GlassMenuGroup>
                <GlassMenuLabel>Sort by</GlassMenuLabel>
                <GlassMenuRadioGroup value={sort} onValueChange={setSort}>
                  <GlassMenuRadioItem value="name">Name</GlassMenuRadioItem>
                  <GlassMenuRadioItem value="date">Date modified</GlassMenuRadioItem>
                  <GlassMenuRadioItem value="size">Size</GlassMenuRadioItem>
                </GlassMenuRadioGroup>
              </GlassMenuGroup>
              <GlassMenuSeparator />
              <GlassMenuItem>
                Refresh
                <GlassMenuShortcut>⌘R</GlassMenuShortcut>
              </GlassMenuItem>
            </GlassMenuContent>
          </GlassMenu>
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            Sidebar {sidebar ? 'on' : 'off'}, preview {preview ? 'on' : 'off'}, sorted by {sort}
          </p>
        </>
      )}
    </DemoScene>
  )
}
