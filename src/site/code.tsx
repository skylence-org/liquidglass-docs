import { CheckIcon, CopyIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useState, type ReactNode } from 'react'

import { Button } from '../components/ui/button.tsx'
import { UI } from './ui.ts'

// One pass over the source: comments, strings, JSX tag names, attributes, keywords.
const TSX = new RegExp(
  [
    String.raw`(?<comment>\/\/[^\n]*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->)`,
    String.raw`(?<string>'[^'\n]*'|"[^"\n]*"|\x60[^\x60]*\x60)`,
    String.raw`(?<=<\/?)(?<tag>[A-Za-z][\w.]*)`,
    String.raw`(?<attr>\b[a-zA-Z][\w-]*)(?==[{"'])`,
    String.raw`\b(?<keyword>import|from|export|const|let|function|return|type|default|true|false|null|undefined|new|if)\b`,
  ].join('|'),
  'gu',
)
const BASH = /(?<comment>#[^\n]*)|(?<string>'[^'\n]*'|"[^"\n]*")|^(?<keyword>[\w-]+)/gmu

type CodeLang = 'tsx' | 'bash'

const langOf = (title?: string): CodeLang => (title?.toLowerCase() === 'terminal' ? 'bash' : 'tsx')

function highlight(code: string, lang: CodeLang): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  for (const match of code.matchAll(lang === 'bash' ? BASH : TSX)) {
    const kind = Object.entries(match.groups ?? {}).find(([, value]) => value !== undefined)?.[0]
    if (kind !== undefined) {
      if (match.index > last) out.push(code.slice(last, match.index))
      out.push(
        <span key={match.index} className={`tok-${kind}`}>
          {match[0]}
        </span>,
      )
      last = match.index + match[0].length
    }
  }
  out.push(code.slice(last))
  return out
}

/**
 * Copies `text`. The button keeps its action name; a polite status region says "Copied" to
 * screen readers, and the icons cross-fade for everyone else.
 */
export function CopyButton({ text, className = '' }: { text: string; className?: string }): ReactNode {
  const [done, setDone] = useState(false)
  const copy = (): void => {
    navigator.clipboard.writeText(text).then(
      () => {
        setDone(true)
        setTimeout(() => {
          setDone(false)
        }, 1400)
      },
      () => {
        // No clipboard (no permission, or an insecure page): nothing to confirm.
      },
    )
  }
  return (
    <>
      <Button variant="ghost" size="icon-sm" onClick={copy} aria-label={UI.code.copy} className={className}>
        <span aria-hidden className="icon-swap">
          <HugeiconsIcon icon={CopyIcon} data-shown={!done} className="size-3.5" />
          <HugeiconsIcon icon={CheckIcon} data-shown={done} className="size-3.5" />
        </span>
      </Button>
      <span role="status" className="sr-only">
        {done ? UI.code.copied : ''}
      </span>
    </>
  )
}

/** Highlighted source. The title, when there is one, names the file ("terminal" for a shell). */
export function CodeBlock({ code, title }: { code: string; title?: string | undefined }): ReactNode {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-code">
      {title !== undefined && (
        <div className="flex h-10 items-center justify-between border-b border-border pr-1.5 pl-4">
          <span className="font-mono text-caption text-muted-foreground">{title}</span>
          <CopyButton text={code} />
        </div>
      )}
      <div className="relative">
        {title === undefined && <CopyButton text={code} className="absolute top-2 right-2" />}
        <pre className="max-h-[520px] overflow-auto px-4 py-3.5 font-mono text-ui leading-[1.7] text-foreground">
          <code>{highlight(code, langOf(title))}</code>
        </pre>
      </div>
    </div>
  )
}
