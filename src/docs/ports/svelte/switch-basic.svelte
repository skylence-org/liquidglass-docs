<script lang="ts">
  import '@skylence-ai/liquidglass-svelte/glass.css'
  import { GlassSwitch } from '@skylence-ai/liquidglass-svelte'

  // A label and its description focus and toggle the switch: `id` goes to the input and `for` is on the
  // label. `bind:checked` keeps the state in a variable of yours.
  let on = $state(true)
</script>

<div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
  <div class="inline-flex items-center gap-3">
    <GlassSwitch id="notifications" bind:checked={on} />
    <label for="notifications" class="relative flex cursor-pointer flex-col select-none">
      <span class="text-[13px] font-medium text-foreground">Notifications</span>
      <span class="text-[12px] text-muted-foreground">Banners and sounds</span>
    </label>
  </div>
</div>
