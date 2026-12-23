import { ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { GlassSlideToConfirm } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// `pendingLabel` is written beside the spinner while `[confirm]` runs, `successLabel` beside the check once
// it resolves, and `resetAfter` opens the track again that many milliseconds later.
@Component({
  selector: 'app-slide-reset',
  imports: [GlassSlideToConfirm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <div class="w-full max-w-sm">
        <div
          lgGlassSlideToConfirm
          label="Slide to send"
          [shimmer]="false"
          pendingLabel="Sending"
          successLabel="Sent"
          [resetAfter]="2500"
          [confirm]="send"
        ></div>
      </div>
      <p role="status" class="h-5 text-ui text-muted-foreground">
        {{ sent() === 0 ? 'Nothing sent yet' : 'Sent ' + sent() + (sent() === 1 ? ' time' : ' times') }}
      </p>
    </div>
  `,
})
export class SlideResetDemo {
  readonly sent = signal(0)
  readonly send = async (): Promise<void> => {
    await wait(1200)
    this.sent.set(this.sent() + 1)
  }
}
