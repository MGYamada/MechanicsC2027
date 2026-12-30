<!-- 回転の向き。角度は度で指定し、右向きから反時計回りを正とする。 -->
<script setup lang="ts">
import { computed } from 'vue'
import { arcPath } from '../utils/plot'

const p = withDefaults(defineProps<{
  x: number
  y: number
  r: number
  from: number
  to: number
  color?: string
}>(), { color: 'var(--c-vel)' })

const tip = computed(() => {
  const a = p.to * Math.PI / 180
  const c = Math.cos(a)
  const s = Math.sin(a)
  const h = Math.sign(p.to - p.from) * Math.min(19, p.r * 0.66)
  const x = p.x + p.r * c
  const y = p.y - p.r * s
  return [x + h * s, y + h * c, x, y]
})
</script>

<template>
  <g>
    <path :d="arcPath(x, y, r, from, to - Math.sign(to - from) * 410 / r)" :stroke="color" fill="none" stroke-width="2.4" />
    <VecArrow :x1="tip[0]" :y1="tip[1]" :x2="tip[2]" :y2="tip[3]" :color="color" />
  </g>
</template>
