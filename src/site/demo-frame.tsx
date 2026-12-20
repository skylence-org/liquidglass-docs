import { Tabs } from 'radix-ui'
import type { ReactNode } from 'react'

import { UI } from './ui.ts'

const trigger =
  'inline-flex h-7 cursor-pointer items-center justify-center gap-1.5 rounded-md px-2.5 text-ui whitespace-nowrap text-muted-foreground transition-colors duration-150 hover:text-foreground data-[state=active]:bg-muted data-[state=active]:font-medium data-[state=active]:text-foreground'

/**
 * A live example in its card: a header with Preview and Code tabs and the file's name, and under it the
 * stage (at least 340 px tall). The preview stays mounted while the code shows, so the glass keeps its state;
 * `code` is left out for a preview with no source to show. Arrow keys, Home and End move between the tabs.
 */
export function DemoFrame({
  file,
  label,
  code,
  children,
}: {
  file: string
  label?: string | undefined
  code?: ReactNode
  children: ReactNode
}): ReactNode {
  return (
    <Tabs.Root
      defaultValue="preview"
      className="flex flex-col overflow-hidden rounded-2xl border border-border bg-background"
    >
      <div className="flex h-11 items-center gap-1 border-b border-border px-2">
        <Tabs.List aria-label={label ?? UI.code.example} className="inline-flex items-center gap-0.5">
          <Tabs.Trigger value="preview" className={trigger}>
            {UI.code.preview}
          </Tabs.Trigger>
          {code !== undefined && (
            <Tabs.Trigger value="code" className={trigger}>
              {UI.code.code}
            </Tabs.Trigger>
          )}
        </Tabs.List>
        <span className="ml-auto truncate pr-2 font-mono text-micro text-muted-foreground">{file}</span>
      </div>
      <Tabs.Content
        value="preview"
        forceMount
        className="flex min-h-[340px] focus-visible:outline-offset-[-2px] data-[state=inactive]:hidden [&>*]:rounded-none"
      >
        {children}
      </Tabs.Content>
      {code !== undefined && (
        <Tabs.Content value="code" className="p-3 focus-visible:outline-offset-[-2px]">
          {code}
        </Tabs.Content>
      )}
    </Tabs.Root>
  )
}
