import { ChangeDetectionStrategy, Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { GlassDirective } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.
@Component({
  selector: 'app-docs-link',
  imports: [GlassDirective, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      lgGlass
      routerLink="/docs"
      data-glass
      data-glass-button
      data-glass-size="lg"
      data-glass-material="tinted"
      material="tinted"
      [interactive]="true"
      [pull]="true"
      class="bg-violet-600 text-white"
    >
      Read the docs
    </a>
  `,
})
export class DocsLink {}
