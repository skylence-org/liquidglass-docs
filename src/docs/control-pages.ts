// The Tabs, Input and Date Reel pages, gathered so display-pages.ts stays under its import limit.

import { DATE_REEL_PAGE, type DateReelDemoId } from './date-reel-page.ts'
import { INPUT_PAGE, type InputDemoId } from './input-page.ts'
import { TABS_PAGE, type TabsDemoId } from './tabs-page.ts'

export type ControlDemoId = TabsDemoId | InputDemoId | DateReelDemoId

export const CONTROL_PAGES = [TABS_PAGE, INPUT_PAGE, DATE_REEL_PAGE]
