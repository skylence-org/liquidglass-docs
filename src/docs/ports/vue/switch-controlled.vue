<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassSwitch } from '@skylence-ai/liquidglass-vue'
import { ref } from 'vue'

// Controlled: `v-model:checked` is the state you own, or pass `:checked` and hear `@checked-change` yourself.
const wifi = ref(true)
</script>

<template>
  <div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-4">
    <GlassSwitch id="wifi" v-model:checked="wifi" />
    <label for="wifi" class="w-24 text-body-sm font-medium text-foreground">Wi-Fi {{ wifi ? 'on' : 'off' }}</label>
  </div>
</template>
