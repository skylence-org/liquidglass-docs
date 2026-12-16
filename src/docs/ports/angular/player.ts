import { ChangeDetectionStrategy, Component, output } from '@angular/core'
import { GlassButton } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.
@Component({
  selector: 'app-player',
  imports: [GlassButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative">
      <img #cover src="/cover.jpg" alt="" />
      <button
        lgGlassButton
        [backdrop]="cover"
        size="xl"
        iconPosition="start"
        class="absolute bottom-6 left-6"
        (click)="play.emit()"
      >
        <svg lgIcon viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M7 4.5v15L20 12Z" />
        </svg>
        Play
      </button>
    </div>
  `,
})
export class Player {
  readonly play = output<void>()
}
