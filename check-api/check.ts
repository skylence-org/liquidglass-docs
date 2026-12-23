// Fails when an API table and the props type its package exports name different things, in any of the five frameworks:
// a row for a prop that is not there, or a prop of the library's own with no row. Run by `npm run check`.

import { rowIn } from '../src/docs/api.ts'
import { PAGES, type Block } from '../src/docs/content.ts'
import { FRAMEWORKS } from '../src/docs/frameworks.ts'
import { propsOf, selectorOf, type Source } from './props.ts'

type Table = Extract<Block, { type: 'props' | 'fields' | 'items' }>

/** The prop a name in a table stands for: `@checkedChange` is Vue's `onCheckedChange`, `(checkedChange)` Angular's `checkedChange`. */
function propOf(name: string): string {
  if (name.startsWith('@')) return `on${name.charAt(1).toUpperCase()}${name.slice(2)}`
  return name.replace(/^\((?<output>\w+)\)$/u, '$<output>')
}

/** What the class and the style of an Angular component's own element are, is not the component's to declare. */
const HOST = new Set(['class', 'style'])

/**
 * Options of the glass that the button's type takes along in React, Svelte and Solid, and that are not for a button: they
 * belong to cards, fields and the action button. No row for them.
 */
const UNUSED = new Map([['GlassButton', ['shadow', 'kind', 'blur', 'restHeight', 'optics', 'droplet']]])

function problems(table: Table, source: Source): string[] {
  const type = table.type !== 'props' || source === 'angular' ? table.of : `${table.of}Props`
  const declared = propsOf(source, type)
  if (declared === undefined) return [`${source}: no ${type}`]
  // Vue's types do not name the attributes that go to the element inside.
  const native = new Set(source === 'vue' ? table.rows.filter((row) => row.native).map((row) => row.name) : [])
  const rows = table.rows.flatMap((row) => rowIn(row, source === 'core' ? 'react' : source) ?? [])
  // A slot (`#icon`) and a directive on a child (`[lgIcon]`) are not props: no type names them.
  const names = rows.map((row) => row.name).filter((name) => /^[\w@(]/u.test(name))
  const known = new Set(declared.map((prop) => prop.name))
  const shown = new Set(names.map((name) => propOf(name)))
  // What the last row says goes on to the element counts as named.
  const passed = rows
    .filter((row) => row.name.startsWith('…'))
    .flatMap((row) => row.description.match(/(?<=`)[\w-]+(?=`)/gu) ?? [])
  const covered = new Set([
    ...shown,
    ...passed,
    ...(UNUSED.get(table.of) ?? []),
    ...[...shown].map((name) => `onUpdate:${name}`),
  ])
  const wrong = [...shown].filter(
    (name) => !known.has(name) && !native.has(name) && !(source === 'angular' && HOST.has(name)),
  )
  // A trigger is a button, and takes what a button takes.
  const like = table.type === 'props' && table.like !== undefined ? propsOf(source, `${table.like}Props`) : []
  for (const prop of like ?? []) covered.add(prop.name)
  const missing = declared.filter((prop) => prop.own && !covered.has(prop.name))
  return [
    ...wrong.map((name) => `${source}: the table has ${name}, ${type} has not`),
    ...missing.map((prop) => `${source}: ${type} has ${prop.name}, the table has not`),
  ]
}

const found = PAGES.flatMap((page) =>
  page.blocks.flatMap((block): string[] => {
    if (block.type === 'fields') return problems(block, 'core').map((text) => `${page.slug}, ${text}`)
    if (block.type !== 'props' && block.type !== 'items') return []
    // One directive can go by two names: `[lgGlassMenu], [lgGlassDropdownMenu]`.
    const selector = block.type === 'props' ? selectorOf(block.of) : undefined
    return [
      ...FRAMEWORKS.flatMap(({ id }) => problems(block, id)),
      ...(block.type === 'items' || selector?.split(', ').includes(block.selector) === true
        ? []
        : [`angular: the selector of ${block.of} is ${String(selector)}`]),
    ].map((text) => `${page.slug}, ${text}`)
  }),
)

if (found.length > 0) {
  console.error(`The API tables and the library do not agree:\n${found.join('\n')}`)
  process.exitCode = 1
}
