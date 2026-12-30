<!-- 第13回：係数が正の区間だけで正になる変分を選ぶ -->
<script setup lang="ts">
import { fnPath, areaPath } from '../../utils/plot'
const X = (t: number) => 60 + 306 * t
const B = fnPath(t => 122 - 91 * Math.sin(Math.PI * t), 0, 1, X, y => y)
function test(t: number) {
  const z = (t - 0.5) / 0.215
  return Math.abs(z) < 1 ? Math.exp(1 - 1 / (1 - z * z)) : 0
}
const eta = areaPath(test, 0, 1, X, v => 265 - 91 * v, 200)
</script>

<template>
  <svg viewBox="0 0 420 306" class="fig" role="img" aria-label="係数が正の区間だけで正になる変分を選ぶ">
    <path d="M92.72 92V265M333.28 92V265" class="aux" />
    <VecArrow :x1="29" :y1="92" :x2="399" :y2="92" :w="1.5" :head="11" />
    <VecArrow :x1="29" :y1="265" :x2="399" :y2="265" :w="1.5" :head="11" />
    <path :d="B" stroke="var(--slidev-theme-primary)" stroke-width="2.7" fill="none" />
    <path :d="eta" stroke="var(--c-hl)" stroke-width="2.4" fill="#fff2d7" />
    <SvgTex :x="213" :y="18" t="*B*(*t*)" anchor="middle" color="var(--slidev-theme-primary)" />
    <SvgTex :x="213" :y="77" t="正の区間" anchor="middle" color="var(--slidev-theme-primary)" />
    <SvgTex :x="267" :y="197" t="*η*(*t*)" color="var(--c-hl)" />
    <SvgTex :x="399" :y="116" t="*t*" anchor="middle" />
    <SvgTex :x="399" :y="288" t="*t*" anchor="middle" />
    <SvgTex :x="60" :y="293" t="*t*_{1}" anchor="middle" />
    <SvgTex :x="366" :y="293" t="*t*_{2}" anchor="middle" />
  </svg>
</template>
