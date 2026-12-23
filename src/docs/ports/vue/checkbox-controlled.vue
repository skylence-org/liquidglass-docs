<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassCheckbox } from '@skylence-ai/liquidglass-vue'
import { ref } from 'vue'

// Controlled: `v-model:checked` keeps the state in a ref of yours.
const news = ref(true)
</script>

<template>
  <div class="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6 gap-3">
    <GlassCheckbox id="news" v-model:checked="news" />
    <label for="news" class="w-40 text-body-sm font-medium text-foreground">Newsletter {{ news ? 'on' : 'off' }}</label>
  </div>
</template>
