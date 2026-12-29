<!-- SVG 内に矢印（ベクトル・座標軸）を描く -->
<script setup lang="ts">
import { computed } from 'vue'

const p = withDefaults(defineProps<{
  x1: number
  y1: number
  x2: number
  y2: number
  color?: string
  w?: number
  head?: number
  dash?: string
}>(), { color: 'var(--c-ink)', w: 2.4, head: 12 })

const g = computed(() => {
  const dx = p.x2 - p.x1
  const dy = p.y2 - p.y1
  const L = Math.hypot(dx, dy) || 1
  const ux = dx / L
  const uy = dy / L
  const h = Math.min(p.head, L * 0.6)
  const hw = h * 0.36
  const bx = p.x2 - ux * h
  const by = p.y2 - uy * h
  return {
    lx: p.x2 - ux * h * 0.8,
    ly: p.y2 - uy * h * 0.8,
    pts: `${p.x2},${p.y2} ${bx - uy * hw},${by + ux * hw} ${bx + uy * hw},${by - ux * hw}`,
  }
})
</script>

<template>
  <g>
    <line
      :x1="x1" :y1="y1" :x2="g.lx" :y2="g.ly"
      :style="{ stroke: color }" :stroke-width="w" :stroke-dasharray="dash" stroke-linecap="round"
    />
    <polygon :points="g.pts" :style="{ fill: color }" />
  </g>
</template>
