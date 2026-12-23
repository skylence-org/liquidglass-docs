import { ChangeDetectionStrategy, Component } from '@angular/core'
import { GlassActionButton } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// Left: `resetAfter` goes back to idle after a success. Right: a rejected action goes back at once,
// `errorLabel` says so until the next press, and `(actionError)` gets the error.
@Component({
  selector: 'app-action-button-reset',
  imports: [GlassActionButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative flex min-h-96 w-full items-center justify-center flex-wrap gap-x-8 gap-y-5 rounded-xl bg-stage max-sm:min-h-[340px]"
    >
      <button
        lgGlassActionButton
        label="Add to cart"
        size="lg"
        material="tinted"
        class="bg-blue-600 text-white"
        pendingLabel="Adding"
        successLabel="Added"
        [resetAfter]="2400"
        [action]="add"
      >
        <svg
          lgIcon
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 4v16M4 12h16" />
        </svg>
      </button>
      <button
        lgGlassActionButton
        label="Send (fails)"
        size="lg"
        material="tinted"
        class="bg-rose-600 text-white"
        pendingLabel="Sending"
        errorLabel="Not sent, retry"
        [action]="send"
        (actionError)="warn($event)"
      ></button>
    </div>
  `,
})
export class ActionButtonResetDemo {
  readonly add = (): Promise<void> => wait(900)
  readonly send = async (): Promise<void> => {
    await wait(900)
    throw new Error('Offline')
  }

  warn(error: unknown): void {
    console.warn(error)
  }
}
