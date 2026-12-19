import { DATE_REEL_DEMOS } from './date-reel-demos.ts'
import { INPUT_DEMOS } from './input-demos.ts'
import { TABS_DEMOS } from './tabs-demos.ts'

/** The live examples of the pages in control-pages.ts, gathered so display-demos.ts stays under its import limit. */
export const CONTROL_DEMOS = {
  ...TABS_DEMOS,
  ...INPUT_DEMOS,
  ...DATE_REEL_DEMOS,
}
