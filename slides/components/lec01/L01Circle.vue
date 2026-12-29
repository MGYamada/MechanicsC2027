<!--
  第1回：等速円運動の設定。
    proj  x, y 軸への射影（R cos ωt, R sin ωt）を示す
-->
<script setup lang="ts">
import { arcPath } from '../../utils/plot'

defineProps<{ proj?: boolean }>()

const C = [185, 185]
const R = 115
const deg = 40
const a = (deg * Math.PI) / 180
const P = [C[0] + R * Math.cos(a), C[1] - R * Math.sin(a)]
const on = (r: number, d: number) => [C[0] + r * Math.cos((d * Math.PI) / 180), C[1] - r * Math.sin((d * Math.PI) / 180)]
const angle = arcPath(C[0], C[1], 32, 0, deg)
const arc = arcPath(C[0], C[1], R, 0, deg)
const turn = arcPath(C[0], C[1], R + 17, 100, 131)
const turnHead = [on(R + 17, 129), on(R + 17, 137)]
</script>

<template>
  <svg viewBox="0 0 400 350" class="fig">
    <VecArrow :x1="35" :y1="C[1]" :x2="378" :y2="C[1]" :w="1.8" />
    <VecArrow :x1="C[0]" :y1="338" :x2="C[0]" :y2="22" :w="1.8" />
    <SvgTex :x="372" :y="C[1] + 22" t="*x*" />
    <SvgTex :x="C[0] - 20" :y="30" t="*y*" />
    <SvgTex :x="C[0] - 20" :y="C[1] + 21" t="O" />
    <circle :cx="C[0]" :cy="C[1]" :r="R" fill="none" style="stroke: var(--c-ink)" stroke-width="2" />
    <path :d="turn" fill="none" style="stroke: var(--c-sub)" stroke-width="2" />
    <VecArrow :x1="turnHead[0][0]" :y1="turnHead[0][1]" :x2="turnHead[1][0]" :y2="turnHead[1][1]" color="var(--c-sub)" :w="2" />
    <text x="92" y="42" text-anchor="end" style="fill: var(--c-sub)">回る向き</text>
    <path :d="angle" fill="none" style="stroke: var(--c-sub)" stroke-width="1.6" />

    <template v-if="!proj">
      <path :d="arc" fill="none" style="stroke: var(--c-hl)" stroke-width="5" stroke-linecap="round" />
      <line :x1="C[0]" :y1="C[1]" :x2="P[0]" :y2="P[1]" style="stroke: var(--c-ink)" stroke-width="2.2" />
      <SvgTex :x="227" :y="176" t="*θ*" />
      <SvgTex :x="212" :y="140" t="*R*" />
      <SvgTex :x="310" :y="150" t="弧の長さ *Rθ*" color="var(--c-hl)" :size="15" />
    </template>
    <template v-else>
      <path class="aux" :d="`M${P[0]} ${P[1]} L${P[0]} ${C[1]} M${P[0]} ${P[1]} L${C[0]} ${P[1]}`" />
      <VecArrow :x1="C[0]" :y1="C[1]" :x2="P[0]" :y2="P[1]" :w="2.8" />
      <SvgTex :x="227" :y="177" t="*ωt*" :size="15" />
      <SvgTex :x="198" :y="140" t="**r**(*t*)" />
      <SvgTex :x="P[0] + 8" :y="C[1] + 22" t="*R* cos *ωt*" anchor="end" :size="15" />
      <SvgTex :x="C[0] - 8" :y="P[1] + 5" t="*R* sin *ωt*" anchor="end" :size="15" />
    </template>

    <circle :cx="P[0]" :cy="P[1]" r="5.5" class="dot" />
    <SvgTex :x="P[0] + 9" :y="P[1] - 8" t="P" />
  </svg>
</template>
