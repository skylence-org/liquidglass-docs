<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassSwitch } from '@skylence-ai/liquidglass-vue'
import { ref } from 'vue'

// A label and its description focus and toggle the switch: `id` goes to the input and `for` is on the label.
// `v-model:checked` keeps the state in a ref of yours.
const on = ref(true)
</script>

<template>
  <div class="flex min-h-[340px] w-full items-center justify-center rounded-xl bg-stage p-6 sm:p-12">
    <div class="inline-flex items-center gap-3">
      <GlassSwitch id="notifications" v-model:checked="on" />
      <label for="notifications" class="relative flex cursor-pointer flex-col select-none">
        <span class="text-[13px] font-medium text-foreground">Notifications</span>
        <span class="text-[12px] text-muted-foreground">Banners and sounds</span>
      </label>
    </div>
  </div>
</template>
