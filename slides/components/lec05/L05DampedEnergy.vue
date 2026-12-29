<!-- 第5回：減衰振動の力学的エネルギー E = K + U の時間変化（減り続ける） -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const g = 0.08
const w1 = Math.sqrt(1 - g * g)
const x = (t: number) => Math.exp(-g * t) * (Math.cos(w1 * t) + (g / w1) * Math.sin(w1 * t))
const v = (t: number) => (-Math.exp(-g * t) * Math.sin(w1 * t)) / w1
const X = (t: number) => 55 + t * 11.2
const Y = (e: number) => 250 - e * 200
const pE = fnPath(t => x(t) ** 2 + v(t) ** 2, 0, 30, X, Y, 400)
const pK = fnPath(t => v(t) ** 2, 0, 30, X, Y, 400)
const pU = fnPath(t => x(t) ** 2, 0, 30, X, Y, 400)
const legend = [
  { label: '*E* = *K* + *U*', color: 'var(--c-hl)', w: 3 },
  { label: '*K*（運動エネルギー）', color: 'var(--c-vel)', w: 1.8 },
  { label: '*U*（位置エネルギー）', color: 'var(--c-ink)', w: 1.8 },
]
</script>

<template>
  <svg viewBox="0 0 410 280" class="fig">
    <VecArrow :x1="55" :y1="250" :x2="402" :y2="250" :w="1.8" />
    <VecArrow :x1="55" :y1="250" :x2="55" :y2="14" :w="1.8" />
    <SvgTex :x="396" :y="270" t="*t*" />
    <SvgTex :x="38" :y="266" t="O" />
    <text x="64" y="24" style="font-size: 14px">エネルギー</text>
    <path :d="pU" fill="none" style="stroke: var(--c-ink)" stroke-width="1.8" stroke-linejoin="round" />
    <path :d="pK" fill="none" style="stroke: var(--c-vel)" stroke-width="1.8" stroke-linejoin="round" />
    <path :d="pE" fill="none" style="stroke: var(--c-hl)" stroke-width="3" stroke-linejoin="round" />
    <g v-for="(l, k) in legend" :key="k">
      <line x1="214" :y1="56 + 24 * k" x2="240" :y2="56 + 24 * k" :style="{ stroke: l.color }" :stroke-width="l.w" />
      <SvgTex :x="248" :y="61 + 24 * k" :t="l.label" :size="14" />
    </g>
  </svg>
</template>
