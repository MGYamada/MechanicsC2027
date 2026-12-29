<!--
  第3回：時定数 τ の意味。
    指定なし  原点での接線が、時刻 τ に終端速度に達する
    steps     時間 τ ごとに、終端速度との差が 1/e 倍になる
-->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

defineProps<{ steps?: boolean }>()

const X = (t: number) => 55 + t * 62
const Y = (v: number) => 250 - v * 150
const f = (t: number) => 1 - Math.exp(-t)
const curve = fnPath(f, 0, 5.3, X, Y)
const y1 = Y(f(1))
const marks = [1, 2, 3, 4].map(k => ({ k, x: X(k), y: Y(f(k)), label: k === 1 ? '*τ*' : `${k}*τ*` }))
const gaps = [0, 1, 2, 3].map(k => ({ k, x: X(k), y: Y(f(k)), label: ['1', '1/*e*', '1/*e*^{2}', '1/*e*^{3}'][k] }))
</script>

<template>
  <svg viewBox="0 0 410 290" class="fig">
    <path class="aux" d="M55 100 L394 100" />
    <template v-if="!steps">
      <path class="aux" :d="`M${X(1)} 100 L${X(1)} 250 M55 ${y1} L${X(1)} ${y1}`" />
    </template>
    <template v-else>
      <path class="aux" :d="marks.map(m => `M${m.x} ${m.y} L${m.x} 250`).join(' ')" />
    </template>

    <VecArrow :x1="55" :y1="250" :x2="402" :y2="250" :w="1.8" />
    <VecArrow :x1="55" :y1="250" :x2="55" :y2="16" :w="1.8" />
    <SvgTex :x="34" :y="26" t="*v*" />
    <SvgTex :x="48" :y="105" t="*v*_{∞}" anchor="end" />
    <SvgTex :x="396" :y="270" t="*t*" />
    <SvgTex :x="38" :y="266" t="O" />

    <template v-if="!steps">
      <line x1="55" y1="250" :x2="X(1)" y2="100" class="aux" style="stroke: var(--c-acc); stroke-width: 1.8" />
      <path class="curve" :d="curve" style="stroke: var(--c-vel)" />
      <circle :cx="X(1)" :cy="y1" r="5" style="fill: var(--c-vel)" />
      <SvgTex :x="X(1)" :y="270" t="*τ*" anchor="middle" />
      <SvgTex :x="125" :y="91" t="傾き *g*" :size="15" color="var(--c-acc)" />
      <SvgTex :x="127" :y="178" t="0.63 *v*_{∞}" :size="15" />
    </template>
    <template v-else>
      <path class="curve" :d="curve" style="stroke: var(--c-vel)" />
      <g v-for="g in gaps" :key="g.k">
        <line :x1="g.x" y1="100" :x2="g.x" :y2="g.y" style="stroke: var(--c-hl)" stroke-width="4" />
        <SvgTex :x="g.x + (g.k ? 0 : 8)" :y="90" :t="g.label" :size="15" :anchor="g.k ? 'middle' : 'start'" color="var(--c-hl)" />
      </g>
      <SvgTex v-for="m in marks" :key="m.k" :x="m.x" :y="270" :t="m.label" anchor="middle" />
      <text x="66" y="56" style="font-size: 14px; fill: var(--c-hl)">終端速度との差（はじめを 1 とする）</text>
    </template>
  </svg>
</template>
