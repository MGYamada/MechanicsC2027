<!-- 第3回：放物線の軌道と、各点での速度（水平成分は変わらない） -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const D = 300
const TAN = (4 * 110) / D
const h = (s: number) => s * TAN * (1 - s / D)
const path = fnPath(h, 0, D, s => 50 + s, v => 235 - v)
const VX = 62
const pts = [60, 150, 240].map((s) => {
  const vy = VX * TAN * (1 - (2 * s) / D)
  return { s, x: 50 + s, y: 235 - h(s), vy, comp: Math.abs(vy) > 1 }
})
</script>

<template>
  <svg viewBox="0 0 420 272" class="fig">
    <VecArrow :x1="50" :y1="235" :x2="406" :y2="235" :w="1.8" />
    <VecArrow :x1="50" :y1="235" :x2="50" :y2="20" :w="1.8" />
    <SvgTex :x="400" :y="256" t="*x*" />
    <SvgTex :x="30" :y="30" t="*y*" />
    <SvgTex :x="32" :y="252" t="O" />
    <path class="curve" :d="path" style="stroke-width: 2" />

    <g v-for="p in pts" :key="p.s">
      <template v-if="p.comp">
        <VecArrow :x1="p.x" :y1="p.y" :x2="p.x + VX" :y2="p.y" color="var(--c-vel)" :w="1.6" :head="9" dash="5 4" />
        <VecArrow :x1="p.x" :y1="p.y" :x2="p.x" :y2="p.y - p.vy" color="var(--c-vel)" :w="1.6" :head="9" dash="5 4" />
      </template>
      <VecArrow :x1="p.x" :y1="p.y" :x2="p.x + VX" :y2="p.y - p.vy" color="var(--c-vel)" :w="3" />
      <circle :cx="p.x" :cy="p.y" r="6" class="dot" />
    </g>

    <SvgTex :x="167" :y="100" t="**v**" anchor="end" color="var(--c-vel)" />
    <SvgTex :x="269" :y="130" t="**v**" color="var(--c-vel)" />
    <SvgTex :x="360" :y="226" t="**v**" color="var(--c-vel)" />
    <SvgTex :x="148" :y="183" t="*v*_{x}" anchor="middle" :size="16" color="var(--c-vel)" />
    <SvgTex :x="326" :y="156" t="*v*_{x}" anchor="middle" :size="16" color="var(--c-vel)" />
    <SvgTex :x="103" :y="142" t="*v*_{y}" anchor="end" :size="16" color="var(--c-vel)" />
    <SvgTex :x="283" :y="202" t="*v*_{y}" anchor="end" :size="16" color="var(--c-vel)" />
    <text x="200" y="112" text-anchor="middle" style="font-size: 14px">最高点</text>
    <text x="218" y="266" text-anchor="middle" style="font-size: 14px; fill: var(--c-sub)">速度の水平成分は、どこでも同じ</text>
  </svg>
</template>
