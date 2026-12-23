// The rows of the Menu page's API reference, kept apart from the page itself.

import type { PropRow } from './api.ts'
import { elementRows } from './control-api.ts'
import { CHILDREN_ROW, contentRows, openRows, OVER_ROW, TEMPO_ROW } from './popup-api.ts'

export const MENU_PROPS: PropRow[] = [...openRows('menu', 'an item was chosen'), OVER_ROW, TEMPO_ROW, CHILDREN_ROW]

const LOOP: PropRow = {
  name: 'loop',
  type: 'boolean',
  default: 'true',
  description: 'Whether the arrow keys go on from the last item to the first.',
}

export const MENU_CONTENT_PROPS: PropRow[] = [
  ...contentRows("'start'", '8'),
  LOOP,
  ...elementRows('div', 'HTMLDivElement', 'menu', '`id`, `aria-label`'),
]

export const DROPDOWN_CONTENT_PROPS: PropRow[] = [
  ...contentRows("'center'", '12'),
  LOOP,
  ...elementRows('div', 'HTMLDivElement', 'menu', '`id`, `aria-label`'),
]

const SELECT: PropRow = {
  name: 'onSelect',
  type: '(event) => void',
  description: 'The item was chosen. Call `event.preventDefault()` and nothing changes: the menu stays as it is.',
  differs: { angular: { name: '(itemSelect)', type: 'GlassMenuSelectEvent' } },
}

const DISABLED: PropRow = {
  name: 'disabled',
  type: 'boolean',
  default: 'false',
  description: 'An item that cannot be chosen, and that the keys skip.',
}

const PASSED = 'Passed to the `<button>`: `type`, its class, its events and the rest.'

const REST: PropRow = {
  name: '…rest',
  type: 'button attributes',
  description: 'Passed to the `<button>`: `type`, `ref`, its class, its events and the rest.',
  differs: {
    vue: { description: PASSED },
    angular: { description: PASSED },
  },
}

const VALUE: PropRow = {
  name: 'value',
  type: 'string',
  description: 'A name of your own for the item. The event has it as `event.detail.value`.',
}

export const MENU_ITEM_PROPS: PropRow[] = [
  SELECT,
  VALUE,
  {
    name: 'destructive',
    type: 'boolean',
    default: 'false',
    description: 'Red, for an action that cannot be taken back.',
  },
  DISABLED,
  REST,
]

export const MENU_CHECKBOX_PROPS: PropRow[] = [
  { name: 'checked', type: 'boolean', twoWay: true, description: 'Whether it is on, when you keep the state.' },
  {
    name: 'defaultChecked',
    type: 'boolean',
    default: 'false',
    description: 'Whether it starts on, when the item keeps its own state.',
  },
  {
    name: 'onCheckedChange',
    type: '(checked: boolean) => void',
    description: 'The new state, each time the user changes it.',
  },
  SELECT,
  VALUE,
  DISABLED,
  REST,
]

export const MENU_RADIO_GROUP_PROPS: PropRow[] = [
  { name: 'value', type: 'string', twoWay: true, description: 'The item picked, when you keep the state.' },
  {
    name: 'defaultValue',
    type: 'string',
    description: 'The item picked at the start, when the group keeps its own state.',
  },
  {
    name: 'onValueChange',
    type: '(value: string) => void',
    description: 'The item picked, each time the user picks another.',
  },
  { ...CHILDREN_ROW, description: 'The radio items.' },
  { name: '…rest', type: 'div attributes', description: 'Passed to the `<div>`: its class, its events and the rest.' },
]

export const MENU_RADIO_ITEM_PROPS: PropRow[] = [
  {
    name: 'value',
    type: 'string',
    description: 'What the group has as its `value` when this item is picked. Required.',
  },
  SELECT,
  DISABLED,
  REST,
]
