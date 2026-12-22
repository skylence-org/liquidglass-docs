import { GlassSwitch, setGlassTempo, useGlassTempo } from '@skylence-ai/liquidglass-react'
import { Tabs } from 'radix-ui'
import { useEffect, type ReactNode } from 'react'

import { cn } from '../lib/utils.ts'
import { UI } from './ui.ts'

const trigger =
  'inline-flex h-7 cursor-pointer items-center justify-center gap-1.5 rounded-md px-2.5 text-ui whitespace-nowrap text-muted-foreground transition-colors duration-150 hover:text-foreground data-[state=active]:bg-muted data-[state=active]:font-medium data-[state=active]:text-foreground'

/**
 * A demo's source as its Code tab shows it: with the Quick switch on, `tempo="quick"` is on the demo's first glass
 * component (on a line of its own where the props are).
 */
export function useDemoSource(source: string, quick = false): string {
  const tempo = useGlassTempo()
  if (!quick || tempo !== 'quick') return source
  return source.replace(
    /(^export function[\s\S]*?<Glass\w+)(\s*)/mu,
    (_, before: string, gap: string) => `${before}${gap === '' ? ' ' : gap}tempo="quick"${gap}`,
  )
}

/** Sets the page's tempo, and puts it back when the reader leaves for a page without the switch. */
function QuickSwitch(): ReactNode {
  const tempo = useGlassTempo()
  useEffect(
    () => () => {
      setGlassTempo('default')
    },
    [],
  )
  return (
    <label
      title={UI.code.quickHint}
      className="flex cursor-pointer items-center gap-3 pr-1 text-ui font-medium text-foreground select-none max-sm:ml-auto"
    >
      <GlassSwitch
        size="sm"
        color="#ff9500"
        checked={tempo === 'quick'}
        onCheckedChange={(on) => {
          setGlassTempo(on ? 'quick' : 'default')
        }}
      />
      {UI.code.quick}
    </label>
  )
}

/** The end of the header: the file's name, and the Quick switch, which takes its place on a phone. */
function FrameEnd({ file, quick }: { file: string; quick: boolean }): ReactNode {
  return (
    <>
      <span
        className={cn('ml-auto truncate pr-2 font-mono text-micro text-muted-foreground', quick && 'max-sm:hidden')}
      >
        {file}
      </span>
      {quick && <QuickSwitch />}
    </>
  )
}

/**
 * A live example in its card: a header with Preview and Code tabs and the file's name, and under it the
 * stage (at least 340 px tall). The preview stays mounted while the code shows, so the glass keeps its state;
 * `code` is left out for a preview with no source to show. `quick` adds the Quick switch. Arrow
 * keys, Home and End move between the tabs.
 */
export function DemoFrame({
  file,
  label,
  code,
  quick = false,
  children,
}: {
  file: string
  label?: string | undefined
  code?: ReactNode
  quick?: boolean | undefined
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
        <FrameEnd file={file} quick={quick} />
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
