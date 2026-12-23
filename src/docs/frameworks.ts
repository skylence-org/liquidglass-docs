// The five frameworks the docs show code for. Plain data, no React: the site renders it.

export type FrameworkId = 'react' | 'vue' | 'svelte' | 'solid' | 'angular'

export type Framework = {
  id: FrameworkId
  name: string
  /** The npm package. */
  pkg: string
  /** What the package needs from the framework, as its peer dependency says. */
  requires: string
  /** The extension of a code sample written in it. */
  ext: string
  /** How the package's glass.css gets into the app. */
  styles: string
}

const BY_ID: Record<FrameworkId, Framework> = {
  react: {
    id: 'react',
    name: 'React',
    pkg: '@skylence-ai/liquidglass-react',
    requires: 'React 19 or later',
    ext: 'tsx',
    styles:
      'Import `@skylence-ai/liquidglass-react/glass.css` once, where the app starts or next to the component. It holds the material, and the sizes and layout of every component with the look each has before its glass draws.',
  },
  vue: {
    id: 'vue',
    name: 'Vue',
    pkg: '@skylence-ai/liquidglass-vue',
    requires: 'Vue 3.5 or later',
    ext: 'vue',
    styles:
      'Import `@skylence-ai/liquidglass-vue/glass.css` once, where the app starts or next to the component. It holds the material, and the sizes and layout of every component with the look each has before its glass draws.',
  },
  svelte: {
    id: 'svelte',
    name: 'Svelte',
    pkg: '@skylence-ai/liquidglass-svelte',
    requires: 'Svelte 5.29 or later (the glass attachment needs it)',
    ext: 'svelte',
    styles:
      'Import `@skylence-ai/liquidglass-svelte/glass.css` once, where the app starts or next to the component. It holds the material, and the sizes and layout of every component with the look each has before its glass draws.',
  },
  solid: {
    id: 'solid',
    name: 'Solid',
    pkg: '@skylence-ai/liquidglass-solid',
    requires: 'Solid 1.9 (`solid-js@^1.9`; Solid 2 is not supported yet)',
    ext: 'tsx',
    styles:
      'Import `@skylence-ai/liquidglass-solid/glass.css` once, where the app starts or next to the component. It holds the material, and the sizes and layout of every component with the look each has before its glass draws.',
  },
  angular: {
    id: 'angular',
    name: 'Angular',
    pkg: '@skylence-ai/liquidglass-angular',
    requires: 'Angular 22 or later (`@angular/core`, `@angular/common` and `@angular/forms`)',
    ext: 'ts',
    styles:
      'Add `@skylence-ai/liquidglass-angular/glass.css` to the `styles` of `angular.json`, or `@import` it in your global stylesheet. It holds the material, and the sizes and layout of every component with the look each has before its glass draws.',
  },
}

export const FRAMEWORKS: Framework[] = [BY_ID.react, BY_ID.vue, BY_ID.svelte, BY_ID.solid, BY_ID.angular]

export const DEFAULT_FRAMEWORK: FrameworkId = 'react'

export const frameworkById = (id: FrameworkId): Framework => BY_ID[id]

export const isFramework = (value: unknown): value is FrameworkId => FRAMEWORKS.some((f) => f.id === value)
