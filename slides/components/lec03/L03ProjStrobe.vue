<!-- 第3回：放物運動を同じ時間ごとに記録し、水平方向と鉛直方向に射影する -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const C = 9.4
const pts = Array.from({ length: 9 }, (_, k) => ({ k, x: 60 + 38 * k, y: 240 - C * k * (8 - k) }))
const curve = fnPath(s => C * (s / 38) * (8 - s / 38), 0, 304, s => 60 + s, v => 240 - v)
const vert = pts.filter(p => p.k > 0 && p.k < 8).map(p => `M${p.x} ${p.y} L${p.x} 240`).join(' ')
const horiz = pts.filter(p => p.k > 0 && p.k <= 4).map(p => `M${p.x} ${p.y} L60 ${p.y}`).join(' ')
</script>

<template>
  <svg viewBox="0 0 420 290" class="fig">
    <path class="aux" :d="vert" />
    <path class="aux" :d="horiz" />
    <VecArrow :x1="60" :y1="240" :x2="406" :y2="240" :w="1.8" />
    <VecArrow :x1="60" :y1="240" :x2="60" :y2="36" :w="1.8" />
    <SvgTex :x="400" :y="261" t="*x*" />
    <SvgTex :x="38" :y="46" t="*y*" />
    <SvgTex :x="40" :y="257" t="O" />

    <path :d="curve" fill="none" style="stroke: var(--c-aux)" stroke-width="1.5" />
    <circle v-for="p in pts" :key="`p${p.k}`" :cx="p.x" :cy="p.y" r="6" class="dot" />
    <circle v-for="p in pts" :key="`x${p.k}`" :cx="p.x" cy="240" r="4" style="fill: var(--c-hl)" />
    <circle v-for="p in pts.slice(0, 5)" :key="`y${p.k}`" cx="60" :cy="p.y" r="4" style="fill: var(--c-hl)" />

    <text x="76" y="26" style="font-size: 14px; fill: var(--c-hl)">鉛直方向：間隔が変わる</text>
    <text x="212" y="274" text-anchor="middle" style="font-size: 14px; fill: var(--c-hl)">水平方向：間隔が等しい</text>
  </svg>
</template>
