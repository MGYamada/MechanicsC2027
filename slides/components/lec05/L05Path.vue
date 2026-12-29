<!--
  第5回：点 A から点 B までの曲がった経路。
    指定なし  微小な変位 dr と、その場所での力 F
    energy    点 A、点 B での速度と、途中ではたらく力 F
-->
<script setup lang="ts">
import type { Pt } from '../../utils/plot'
import { arcPath, bez, bezPath, bezTan } from '../../utils/plot'

defineProps<{ energy?: boolean }>()

const P: Pt[] = [[52, 214], [130, 40], [250, 250], [352, 78]]
const path = bezPath(P)
const pm = bez(P, 0.5)
const tm = bezTan(P, 0.5)
const rot = (v: Pt, deg: number): Pt => {
  const a = (deg * Math.PI) / 180
  return [Math.cos(a) * v[0] + Math.sin(a) * v[1], -Math.sin(a) * v[0] + Math.cos(a) * v[1]]
}
const fd = rot(tm, 55)
const a0 = (Math.atan2(-tm[1], tm[0]) * 180) / Math.PI
const ang = arcPath(pm[0], pm[1], 26, a0, a0 + 55)
const ticks = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11].map((k) => {
  const p = bez(P, k / 12)
  const t = bezTan(P, k / 12)
  return `M${(p[0] - t[1] * 4).toFixed(1)} ${(p[1] + t[0] * 4).toFixed(1)} L${(p[0] + t[1] * 4).toFixed(1)} ${(p[1] - t[0] * 4).toFixed(1)}`
}).join(' ')
const tA = bezTan(P, 0)
const tB = bezTan(P, 1)
</script>

<template>
  <svg viewBox="0 0 420 260" class="fig">
    <path :d="path" fill="none" style="stroke: var(--c-aux)" stroke-width="2" />
    <path v-if="!energy" :d="ticks" fill="none" style="stroke: var(--c-aux)" stroke-width="1.2" />
    <circle :cx="P[0][0]" :cy="P[0][1]" r="4.5" class="dot" />
    <circle :cx="P[3][0]" :cy="P[3][1]" r="4.5" class="dot" />
    <text x="30" y="234" style="font-size: 17px">A</text>
    <text :x="energy ? 362 : 362" :y="energy ? 96 : 74" style="font-size: 17px">B</text>

    <VecArrow :x1="pm[0]" :y1="pm[1]" :x2="pm[0] + fd[0] * 78" :y2="pm[1] + fd[1] * 78" color="var(--c-force)" :w="3" />
    <SvgTex :x="pm[0] + fd[0] * 78 + 6" :y="pm[1] + fd[1] * 78" t="**F**" color="var(--c-force)" />
    <template v-if="!energy">
      <path :d="ang" fill="none" style="stroke: var(--c-ink)" stroke-width="1.3" />
      <VecArrow :x1="pm[0]" :y1="pm[1]" :x2="pm[0] + tm[0] * 50" :y2="pm[1] + tm[1] * 50" :w="3.2" />
      <SvgTex :x="pm[0] + tm[0] * 50 - 6" :y="pm[1] + tm[1] * 50 + 26" t="*d***r**" />
      <SvgTex :x="pm[0] + 36" :y="pm[1] - 8" t="*θ*" :size="16" />
    </template>
    <template v-else>
      <circle :cx="pm[0]" :cy="pm[1]" r="4" class="dot" />
      <VecArrow :x1="P[0][0]" :y1="P[0][1]" :x2="P[0][0] + tA[0] * 40" :y2="P[0][1] + tA[1] * 40" color="var(--c-vel)" :w="3" />
      <SvgTex :x="P[0][0] + tA[0] * 40 + 12" :y="P[0][1] + tA[1] * 40 + 14" t="**v**_{\rm A}" color="var(--c-vel)" />
      <VecArrow :x1="P[3][0]" :y1="P[3][1]" :x2="P[3][0] + tB[0] * 66" :y2="P[3][1] + tB[1] * 66" color="var(--c-vel)" :w="3" />
      <SvgTex :x="P[3][0] + tB[0] * 40 - 12" :y="P[3][1] + tB[1] * 40" t="**v**_{\rm B}" anchor="end" color="var(--c-vel)" />
    </template>
  </svg>
</template>
