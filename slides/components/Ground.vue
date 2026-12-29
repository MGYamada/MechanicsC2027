<!-- SVG 内に床・地面を描く（水平な線と、その下の斜線） -->
<script setup lang="ts">
import { computed } from 'vue'

const p = withDefaults(defineProps<{ x1: number, x2: number, y: number, step?: number }>(), { step: 14 })

const hatch = computed(() => {
  let d = ''
  for (let x = p.x1 + 4; x <= p.x2 - 10; x += p.step)
    d += `M${x + 8} ${p.y} l-8 9 `
  return d
})
</script>

<template>
  <g>
    <path :d="hatch" style="stroke: var(--c-aux); fill: none" stroke-width="1.2" />
    <line :x1="x1" :y1="y" :x2="x2" :y2="y" style="stroke: var(--c-ink)" stroke-width="2" stroke-linecap="round" />
  </g>
</template>
