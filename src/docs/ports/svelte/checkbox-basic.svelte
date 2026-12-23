<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassCheckbox } from '@skylence-ai/liquidglass-svelte'

  // A label focuses and toggles the checkbox: `id` goes to the input and `for` is on the label. The first one
  // is controlled (`bind:checked`); the second keeps its own state and is a `circle` instead of the `rounded`
  // default.
  let remember = $state(true)
</script>

<div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
  <div class="flex flex-col gap-4">
    <div class="inline-flex items-start gap-3">
      <GlassCheckbox id="remember" bind:checked={remember} />
      <label
        for="remember"
        class="flex min-h-[22px] cursor-pointer flex-col justify-center text-[13px] leading-5 font-medium text-foreground select-none"
      >
        Remember this device
      </label>
    </div>
    <div class="inline-flex items-start gap-3">
      <GlassCheckbox id="circle" shape="circle" />
      <label
        for="circle"
        class="flex min-h-[22px] cursor-pointer flex-col justify-center text-[13px] leading-5 font-medium text-foreground select-none"
      >
        Circle
      </label>
    </div>
  </div>
</div>
