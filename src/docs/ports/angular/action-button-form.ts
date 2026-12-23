import { ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { GlassActionButton } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

// `type="submit"` makes it the form's submit button: Enter in the field presses it, and the form's `(submit)`
// runs as ever. `novalidate` leaves checking the address to you, so the button never goes pending on an
// invalid one.
@Component({
  selector: 'app-action-button-form',
  imports: [GlassActionButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative flex min-h-96 w-full items-center justify-center rounded-xl bg-stage max-sm:min-h-[340px]">
      <form novalidate class="flex flex-wrap items-center justify-center gap-3" #form (submit)="submit($event, form)">
        <input
          name="email"
          type="email"
          aria-label="Email"
          placeholder="you@example.com"
          class="h-12 w-56 rounded-full border border-border bg-background px-5 text-ui text-foreground"
        />
        <button
          lgGlassActionButton
          label="Subscribe"
          type="submit"
          size="lg"
          material="tinted"
          class="bg-blue-600 text-white"
          pendingLabel="Joining"
          successLabel="Joined"
          [resetAfter]="2000"
          [action]="join"
        ></button>
        <p role="status" class="absolute bottom-5 h-5 text-ui text-muted-foreground">{{ sent() }}</p>
      </form>
    </div>
  `,
})
export class ActionButtonFormDemo {
  readonly sent = signal('Nothing sent yet')
  readonly join = (): Promise<void> => wait(1000)

  submit(event: Event, form: HTMLFormElement): void {
    event.preventDefault()
    const email = new FormData(form).get('email')
    this.sent.set(typeof email === 'string' && email !== '' ? `Sent ${email}` : 'Sent nothing: the field is empty')
  }
}
