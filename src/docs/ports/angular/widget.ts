import { ChangeDetectionStrategy, Component } from '@angular/core'
import { GlassCard } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.
@Component({
  selector: 'app-widget',
  imports: [GlassCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative">
      <img #photo src="/wallpaper.jpg" alt="" />
      <lg-glass-card [backdrop]="photo" class="absolute bottom-6 left-6 w-64 p-5">
        <p class="font-semibold">Wednesday</p>
        <p class="text-sm opacity-60">Design review · 10:00</p>
      </lg-glass-card>
    </div>
  `,
})
export class Widget {}
