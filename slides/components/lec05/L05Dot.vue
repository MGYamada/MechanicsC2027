<!-- 第5回：内積の図形的な意味（B の、A の向きの成分） -->
<script setup lang="ts">
import { arcPath } from '../../utils/plot'

const ox = 60
const oy = 180
const th = (40 * Math.PI) / 180
const bx = ox + 210 * Math.cos(th)
const by = oy - 210 * Math.sin(th)
const ang = arcPath(ox, oy, 42, 0, 40)
const pc = 'var(--slidev-theme-primary)'
</script>

<template>
  <svg viewBox="0 0 400 236" class="fig">
    <path class="aux" :d="`M${bx} ${by} L${bx} ${oy}`" />
    <path :d="`M${bx - 10} ${oy} L${bx - 10} ${oy - 10} L${bx} ${oy - 10}`" fill="none" style="stroke: var(--c-aux)" stroke-width="1.2" />
    <path :d="ang" fill="none" style="stroke: var(--c-ink)" stroke-width="1.3" />
    <VecArrow :x1="ox" :y1="oy" :x2="340" :y2="oy" :w="3" />
    <VecArrow :x1="ox" :y1="oy" :x2="bx" :y2="by" :color="pc" :w="3" />
    <SvgTex :x="348" :y="186" t="**A**" />
    <SvgTex :x="bx + 8" :y="by + 2" t="**B**" :color="pc" />
    <SvgTex :x="112" :y="168" t="*θ*" :size="16" />
    <path :d="`M${ox} 198 L${ox} 208 M${ox} 203 L${bx} 203 M${bx} 198 L${bx} 208`" fill="none" style="stroke: var(--c-hl)" stroke-width="2" />
    <SvgTex :x="(ox + bx) / 2" :y="226" t="*B* cos *θ*" anchor="middle" :size="16" color="var(--c-hl)" />
  </svg>
</template>
