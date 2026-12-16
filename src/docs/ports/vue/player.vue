<script setup lang="ts">
import '@skylence-ai/liquidglass-vue/glass.css'
import { GlassButton } from '@skylence-ai/liquidglass-vue'
import { useTemplateRef } from 'vue'

const emit = defineEmits<{ play: [] }>()
const cover = useTemplateRef<HTMLImageElement>('cover')
</script>

<template>
  <div class="relative">
    <img ref="cover" src="/cover.jpg" alt="" />
    <GlassButton
      :backdrop="cover"
      size="xl"
      icon-position="start"
      class="absolute bottom-6 left-6"
      @click="emit('play')"
    >
      <template #icon>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M7 4.5v15L20 12Z" />
        </svg>
      </template>
      Play
    </GlassButton>
  </div>
</template>
