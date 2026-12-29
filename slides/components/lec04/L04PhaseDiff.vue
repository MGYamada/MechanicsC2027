<!-- 第4回：位置と速度の位相差（速度は位置より 4分の1周期だけ先に進む） -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const P = 150
const w = (2 * Math.PI) / P
const X = (s: number) => 50 + s
const xs = fnPath(s => Math.cos(w * s), 0, 335, X, v => 78 - 40 * v, 200)
const vsP = fnPath(s => -Math.sin(w * s), 0, 335, X, v => 212 - 40 * v, 200)
const q = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => 50 + (k * P) / 4)
const grid = q.slice(1).map(x => `M${x} 20 L${x} 262`).join(' ')
</script>

<template>
  <svg viewBox="0 0 410 276" class="fig">
    <path class="aux" :d="grid" style="stroke-width: 1" />
    <VecArrow :x1="50" :y1="78" :x2="402" :y2="78" :w="1.6" :head="10" />
    <VecArrow :x1="50" :y1="128" :x2="50" :y2="8" :w="1.6" :head="10" />
    <SvgTex :x="30" :y="18" t="*x*" />
    <SvgTex :x="43" :y="43" t="*A*" anchor="end" :size="15" />
    <path class="curve" :d="xs" />

    <VecArrow :x1="50" :y1="212" :x2="402" :y2="212" :w="1.6" :head="10" />
    <VecArrow :x1="50" :y1="262" :x2="50" :y2="142" :w="1.6" :head="10" />
    <SvgTex :x="30" :y="152" t="*v*" color="var(--c-vel)" />
    <SvgTex :x="43" :y="177" t="*Aω*_{0}" anchor="end" :size="15" />
    <SvgTex :x="396" :y="232" t="*t*" />
    <path class="curve" :d="vsP" style="stroke: var(--c-vel)" />

    <circle :cx="q[4]" cy="38" r="4.5" class="dot" />
    <circle :cx="q[3]" cy="172" r="4.5" style="fill: var(--c-vel)" />
    <VecArrow :x1="q[4] - 2" :y1="146" :x2="q[3] + 2" :y2="146" :w="1.6" :head="9" color="var(--c-hl)" />
    <text :x="q[4] + 8" y="151" style="font-size: 14px; fill: var(--c-hl)">4分の1周期だけ早い</text>
  </svg>
</template>
