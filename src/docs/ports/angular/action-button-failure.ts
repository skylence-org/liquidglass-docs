import { ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { GlassActionButton } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// A rejected promise, or an `action` that throws, is a failure: idle again, `errorLabel` for its label until
// the next press, and `(actionError)` gets the error. The first press fails and the second succeeds.
@Component({
  selector: 'app-action-button-failure',
  imports: [GlassActionButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative flex min-h-96 w-full items-center justify-center rounded-xl bg-stage max-sm:min-h-[340px]">
      <button
        lgGlassActionButton
        label="Upload"
        size="lg"
        material="tinted"
        class="bg-rose-600 text-white"
        pendingLabel="Uploading"
        successLabel="Uploaded"
        errorLabel="Try again"
        [resetAfter]="2000"
        [action]="upload"
        (actionError)="failed($event)"
      ></button>
      <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">{{ message() }}</p>
    </div>
  `,
})
export class ActionButtonFailureDemo {
  readonly message = signal('Press it')
  private presses = 0
  readonly upload = async (): Promise<void> => {
    this.presses += 1
    await wait(1000)
    if (this.presses % 2 === 1) throw new Error('The connection dropped')
    this.message.set('Uploaded')
  }

  failed(error: unknown): void {
    this.message.set(error instanceof Error ? error.message : 'Failed')
  }
}
