// Reads the props of a component from the type its package exports, in each of the five frameworks, and the fields of
// a type of the core's page effects.

import { fileURLToPath } from 'node:url'
import ts from 'typescript'

import type { FrameworkId } from '../src/docs/frameworks.ts'

const root = fileURLToPath(new URL('..', import.meta.url))

/** Where a type comes from: a framework's package, or the core's page effects. */
export type Source = FrameworkId | 'core'

const entry = (id: Source): string =>
  `${root}node_modules/@skylence-ai/${id === 'core' ? 'liquidglass/src/page-effects' : `liquidglass-${id}/src`}/index.ts`

/** A prop as its package declares it: its name, its type as TypeScript writes it, and its doc comment. */
export type Declared = { name: string; type: string; doc: string; own: boolean }

/** The packages' own sources, read as the site's type check reads them (preserveSymlinks: see check-ports/tsconfig.base.json). */
const program = ts.createProgram({
  rootNames: (['react', 'vue', 'svelte', 'solid', 'angular', 'core'] as const).map((id) => entry(id)),
  options: {
    target: ts.ScriptTarget.ES2022,
    lib: ['lib.es2023.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    customConditions: ['@liquidglass/source'],
    jsx: ts.JsxEmit.Preserve,
    preserveSymlinks: true,
    allowImportingTsExtensions: true,
    types: [],
    strict: true,
    exactOptionalPropertyTypes: true,
    skipLibCheck: true,
    noEmit: true,
  },
})
const checker = program.getTypeChecker()

const exportsOf = (id: Source): ts.Symbol[] => {
  const file = program.getSourceFile(entry(id))
  const module = file === undefined ? undefined : checker.getSymbolAtLocation(file)
  if (module === undefined) throw new Error(`check-api: ${entry(id)} is not there`)
  return checker.getExportsOfModule(module)
}

/**
 * Declared in the library, not by React, the DOM or the framework. A prop of a mapped type of the library's own (`{ [K in
 * Exclude<…>]?: … }`) has no declaration.
 */
const isOwn = ({ declarations = [] }: ts.Symbol): boolean =>
  declarations.length === 0 || declarations.some((node) => node.getSourceFile().fileName.includes('/@skylence-ai/'))

const SIGNAL = /^(?:Input|Model|OutputEmitter)/u

/** The name a template uses: an Angular input can have an `alias`. */
const templateName = (prop: ts.Symbol): string =>
  /\balias: '(?<alias>[^']+)'/u.exec(prop.valueDeclaration?.getText() ?? '')?.groups?.['alias'] ?? prop.name

/** What `name` is declared as: `GlassSwitchProps`, and in Angular the class `GlassSwitch`. */
function find(id: Source, name: string): ts.Symbol | undefined {
  const type = id === 'angular' || id === 'core' ? name : `${name}Props`
  const found = exportsOf(id).find((symbol) => symbol.name === type)
  return found !== undefined && found.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(found) : found
}

/** The props of the component `name` (`GlassSwitch`), or undefined when the package has no such component. */
export function propsOf(id: Source, name: string): Declared[] | undefined {
  const symbol = find(id, name)
  if (symbol === undefined) return undefined
  return checker.getPropertiesOfType(checker.getDeclaredTypeOfSymbol(symbol)).map((prop) => {
    const type = checker.typeToString(checker.getTypeOfSymbol(prop), undefined, ts.TypeFormatFlags.NoTruncation)
    return {
      name: id === 'angular' ? templateName(prop) : prop.name,
      type,
      doc: ts.displayPartsToString(prop.getDocumentationComment(checker)),
      // An Angular component's other members are its insides.
      own: isOwn(prop) && (id !== 'angular' || SIGNAL.test(type)),
    }
  })
}

/** The selector of an Angular component or directive. */
export const selectorOf = (name: string): string | undefined =>
  /\bselector:\s*'(?<selector>[^']+)'/u.exec(find('angular', name)?.valueDeclaration?.getText() ?? '')?.groups?.[
    'selector'
  ]
