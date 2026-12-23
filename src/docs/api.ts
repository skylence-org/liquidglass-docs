// The rows of the API tables: what a row holds, and how each framework writes it.

import type { FrameworkId } from './frameworks.ts'

/** A row as a framework writes it. */
export type Cells = { name: string; type: string; default?: string; description: string }

/** One row of a component's API reference, as React writes it. */
export type PropRow = Cells & {
  /** The frameworks with a two-way binding have one for it (`v-model:checked`). */
  twoWay?: true
  /** An attribute of the element inside, which Vue's types do not name: it hands the ones it does not know on. */
  native?: true
  /** The frameworks that have it, where it is not all five. */
  only?: FrameworkId[]
  /** What a framework writes in another way than `rowIn` works out, or `null` where it has no such prop. */
  differs?: Partial<Record<Exclude<FrameworkId, 'react'>, Partial<Cells> | null>>
}

/** What stands where React takes a node. */
const NODE: Record<FrameworkId, string> = {
  react: 'ReactNode',
  vue: 'string, or the slot of this name',
  svelte: 'string | Snippet',
  solid: 'JSX.Element',
  angular: 'string | TemplateRef',
}

const TWO_WAY: Record<FrameworkId, ((name: string) => string) | undefined> = {
  react: undefined,
  vue: (name) => `v-model:${name}`,
  svelte: (name) => `bind:${name}`,
  solid: undefined,
  angular: (name) => `[(${name})]`,
}

/** `onCheckedChange` is `@checkedChange` in a Vue template and `(checkedChange)` in an Angular one. */
function nameIn(name: string, id: FrameworkId): string {
  if (name === 'className' && id !== 'react') return 'class'
  const event = /^on(?<first>[A-Z])(?<rest>\w+)$/u.exec(name)?.groups
  if (event === undefined || (id !== 'vue' && id !== 'angular')) return name
  const own = `${event['first']?.toLowerCase() ?? ''}${event['rest'] ?? ''}`
  return id === 'vue' ? `@${own}` : `(${own})`
}

/** An Angular output carries the value alone, as `$event`. */
function typeIn(name: string, type: string, id: FrameworkId): string {
  if (type === NODE.react) return NODE[id]
  if (id !== 'angular' || !name.startsWith('on')) return type
  return /^\(\w+: (?<value>[^,]+)\) => \w+$/u.exec(type)?.groups?.['value'] ?? type
}

/** The row as `id` writes it, or undefined where that framework has no such prop. */
export function rowIn(
  { name, type, default: preset, description, twoWay, only, differs }: PropRow,
  id: FrameworkId,
): Cells | undefined {
  const own = id === 'react' ? undefined : differs?.[id]
  if (own === null || only?.includes(id) === false) return undefined
  const cells: Cells = {
    name: nameIn(name, id),
    type: typeIn(name, type, id),
    ...(preset === undefined ? {} : { default: preset }),
    description,
    ...own,
  }
  const bound = twoWay === true ? TWO_WAY[id]?.(cells.name) : undefined
  return bound === undefined ? cells : { ...cells, description: `${cells.description} Two-way: \`${bound}\`.` }
}
