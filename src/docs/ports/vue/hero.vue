<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { Glass } from '@skylence-ai/liquidglass-vue'
import { useTemplateRef } from 'vue'

const photo = useTemplateRef<HTMLImageElement>('photo')
</script>

<template>
  <div class="relative">
    <img ref="photo" src="/hero.jpg" alt="" />
    <Glass :backdrop="photo" class="absolute inset-x-6 bottom-6 rounded-3xl p-6">
      Glass over the photo.
    </Glass>
  </div>
</template>
