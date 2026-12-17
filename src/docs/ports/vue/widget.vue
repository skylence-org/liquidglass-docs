<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassCard } from '@skylence-ai/liquidglass-vue'
import { useTemplateRef } from 'vue'

const photo = useTemplateRef<HTMLImageElement>('photo')
</script>

<template>
  <div class="relative">
    <img ref="photo" src="/wallpaper.jpg" alt="" />
    <GlassCard :backdrop="photo" class="absolute bottom-6 left-6 w-64 p-5">
      <p class="font-semibold">Wednesday</p>
      <p class="text-sm opacity-60">Design review · 10:00</p>
    </GlassCard>
  </div>
</template>
