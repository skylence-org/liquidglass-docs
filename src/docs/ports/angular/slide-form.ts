import { ChangeDetectionStrategy, Component, type ElementRef, signal, viewChild } from '@angular/core'
import { GlassSlideToConfirm } from '@skylence-ai/liquidglass-angular'

// @skylence-ai/liquidglass-angular/glass.css goes in the styles of angular.json.

const FIELD = 'h-10 w-full rounded-full border border-border bg-background px-4 text-ui text-foreground'

// The track is not a submit button, so it sends the form itself: `requestSubmit()` once the fields are valid,
// and a throw otherwise, which springs the thumb back. By keyboard: focus the track, then the arrow keys move
// the thumb by a tenth, End goes to the end and confirms, and Space or Enter held down pull it along until
// they are let go.
@Component({
  selector: 'app-slide-form',
  imports: [GlassSlideToConfirm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-72 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <form class="flex w-full max-w-sm flex-col gap-3" #form (submit)="submit($event, form)">
        <input name="to" required aria-label="Send to" placeholder="Send to" [class]="field" />
        <input name="amount" required inputmode="decimal" aria-label="Amount" placeholder="Amount" [class]="field" />
        <div
          lgGlassSlideToConfirm
          label="Slide to send"
          [shimmer]="false"
          errorLabel="Fill in both fields"
          [resetAfter]="2500"
          [confirm]="send"
        ></div>
      </form>
      <p role="status" class="h-5 text-ui text-muted-foreground">{{ status() }}</p>
    </div>
  `,
})
export class SlideFormDemo {
  private readonly form = viewChild.required<ElementRef<HTMLFormElement>>('form')
  readonly field = FIELD
  readonly status = signal('Nothing sent yet')
  readonly send = (): void => {
    const element = this.form().nativeElement
    if (!element.checkValidity()) {
      element.reportValidity()
      throw new Error('invalid')
    }
    element.requestSubmit()
  }

  submit(event: Event, form: HTMLFormElement): void {
    event.preventDefault()
    const data = new FormData(form)
    const amount = data.get('amount')
    const to = data.get('to')
    if (typeof amount === 'string' && typeof to === 'string') this.status.set(`Sent ${amount} to ${to}`)
  }
}
