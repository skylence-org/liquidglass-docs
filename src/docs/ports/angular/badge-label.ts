import { ChangeDetectionStrategy, Component } from '@angular/core'
import { GlassBadge } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

// A `label` is text that flows through the badge, as "New ▪ New ▪ …". It is an input and not the span's
// content: the glass draws it. `color` is any CSS colour, and the text is always in the page as text, so it
// is read as it stands.
@Component({
  selector: 'app-badge-label',
  imports: [GlassBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div class="flex flex-wrap items-center justify-center gap-4">
        <span lgGlassBadge label="New"></span>
        <span lgGlassBadge label="Beta" color="#8b5cf6"></span>
        <span lgGlassBadge label="Sale" color="#ef4444"></span>
        <span lgGlassBadge label="In stock" color="#16a34a"></span>
      </div>
    </div>
  `,
})
export class BadgeLabelDemo {}
