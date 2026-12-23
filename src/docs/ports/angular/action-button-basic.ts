import { ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { GlassActionButton } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// `[action]` runs on press; its promise keeps the button pending (spinner, `pendingLabel`, `aria-busy`), then
// `successLabel` shows with a check. It takes an arrow function, which the button calls bare. `resetKey`
// takes it back to idle. `material="tinted"` takes its colour from a background class.
@Component({
  selector: 'app-action-button-basic',
  imports: [GlassActionButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-[340px] w-full flex-col items-center justify-center gap-6 rounded-xl bg-stage">
      <button
        lgGlassActionButton
        label="Deploy to production"
        [resetKey]="run()"
        size="lg"
        material="tinted"
        class="bg-[#0a6cff] text-white"
        pendingLabel="Deploying"
        successLabel="Deployed"
        [action]="deploy"
      ></button>
      <button
        type="button"
        class="flex cursor-pointer items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        (click)="run.set(run() + 1)"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          class="size-3.5"
        >
          <path d="M4 3v5h5M4.6 8a9 9 0 1 1-1 6.5" />
        </svg>
        Start over
      </button>
    </div>
  `,
})
export class ActionButtonBasicDemo {
  readonly run = signal(0)
  readonly deploy = (): Promise<void> => wait(1400)
}
