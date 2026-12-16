<script setup lang="ts">
import { useGlass } from '@skylence-ai/liquidglass-vue'
import { useTemplateRef } from 'vue'

const link = useTemplateRef<HTMLAnchorElement>('link')
useGlass(link, { material: 'tinted', interactive: true, pull: true })
</script>

<template>
  <a
    ref="link"
    href="/docs"
    data-glass
    data-glass-button
    data-glass-size="lg"
    data-glass-material="tinted"
    class="bg-violet-600 text-white"
  >
    Read the docs
  </a>
</template>
