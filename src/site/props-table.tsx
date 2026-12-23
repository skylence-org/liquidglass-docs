import type { ReactNode } from 'react'

import { rowIn, type Cells, type PropRow } from '../docs/api.ts'
import type { Block } from '../docs/content.ts'
import { frameworkById, type FrameworkId } from '../docs/frameworks.ts'
import { Inline } from './chrome.tsx'
import { FrameworkTabs } from './framework.tsx'

/** A component's API reference, in the framework picked: where it comes from, and its props. */
export function PropsView({ block }: { block: Extract<Block, { type: 'props' | 'fields' | 'items' }> }): ReactNode {
  if (block.type === 'fields') return <PropsTable rows={block.rows} id="react" />
  return (
    <FrameworkTabs
      panel={(id) => (
        <>
          <p className="text-body-sm text-muted-foreground">
            <Inline
              text={`\`${block.of}\` from \`${frameworkById(id).pkg}\`${id === 'angular' && block.type === 'props' ? `, on \`${block.selector}\`` : ''}.`}
            />
          </p>
          <PropsTable rows={block.rows} id={id} />
        </>
      )}
    />
  )
}

/** One row per prop, as `id` writes it. */
function PropsTable({ rows, id }: { rows: PropRow[]; id: FrameworkId }): ReactNode {
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <table role="table" className="block w-full border-collapse text-left text-ui sm:table">
        <thead role="rowgroup" className="sr-only text-muted-foreground sm:not-sr-only sm:table-header-group">
          <tr role="row" className="border-b border-border">
            {['Name', 'Type', 'Default', 'Description'].map((title) => (
              <th key={title} role="columnheader" className="px-4 py-2.5 font-medium">
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block sm:table-row-group">
          {rows
            .flatMap((row) => rowIn(row, id) ?? [])
            .map((row) => (
              <Row key={row.name} row={row} />
            ))}
        </tbody>
      </table>
    </div>
  )
}

// On a phone a row is a block: the name, its type and default, the description under them. The roles keep it a table
// for a screen reader, which a browser drops when its cells are not table cells any more.
const cell = 'block px-4 sm:table-cell sm:py-2.5'

function Row({ row }: { row: Cells }): ReactNode {
  return (
    <tr role="row" className="block border-b border-border py-3 align-top last:border-b-0 sm:table-row sm:py-0">
      <td role="cell" className={`${cell} font-mono text-foreground sm:whitespace-nowrap`}>
        {row.name}
      </td>
      <td role="cell" className={`${cell} font-mono wrap-anywhere text-muted-foreground sm:wrap-break-word`}>
        {row.type}
      </td>
      <td
        role="cell"
        className={`${cell} font-mono text-muted-foreground sm:whitespace-nowrap ${row.default === undefined ? 'max-sm:sr-only' : ''}`}
      >
        {row.default === undefined ? (
          '-'
        ) : (
          <>
            <span className="font-sans sm:hidden">Default </span>
            {row.default}
          </>
        )}
      </td>
      <td role="cell" className={`${cell} pt-1 text-muted-foreground`}>
        <Inline text={row.description} />
      </td>
    </tr>
  )
}
