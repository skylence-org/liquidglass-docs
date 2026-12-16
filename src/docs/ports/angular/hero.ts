import { ChangeDetectionStrategy, Component } from '@angular/core'
import { Glass } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.
@Component({
  selector: 'app-hero',
  imports: [Glass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative">
      <img #photo src="/hero.jpg" alt="" />
      <lg-glass [backdrop]="photo" class="absolute inset-x-6 bottom-6 rounded-3xl p-6">
        Glass over the photo.
      </lg-glass>
    </div>
  `,
})
export class Hero {}
