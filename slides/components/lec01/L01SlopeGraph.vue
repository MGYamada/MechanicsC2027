<!--
  第1回：x–t グラフと傾き。
    mode="secant"   2点を結ぶ直線の傾き（平均速度）
    mode="tangent"  Δt → 0 で接線の傾きに近づく（速度）
-->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

withDefaults(defineProps<{ mode?: 'secant' | 'tangent' }>(), { mode: 'secant' })

const f = (t: number) => 0.25 * t * t + 0.3
const X = (t: number) => 50 + t * 60
const Y = (v: number) => 290 - v * 28
const curve = fnPath(f, 0, 5.5, X, Y)
const t1 = 1.5
const t2 = 4.2
const P1 = [X(t1), Y(f(t1))]
const P2 = [X(t2), Y(f(t2))]

// 2点を通る直線を、区間 [a, b] で描く
function chord(tb: number, a: number, b: number) {
  const m = (f(tb) - f(t1)) / (tb - t1)
  const g = (t: number) => f(t1) + m * (t - t1)
  return { x1: X(a), y1: Y(g(a)), x2: X(b), y2: Y(g(b)) }
}
const sec = chord(t2, 0.9, 5.0)
const fading = [
  { ...chord(4.8, 0.9, 5.2), tb: 4.8, o: 0.3 },
  { ...chord(3.7, 0.7, 4.6), tb: 3.7, o: 0.5 },
  { ...chord(2.6, 0.5, 3.8), tb: 2.6, o: 0.75 },
]
const slope = 0.5 * t1
const tan = { x1: X(0.35), y1: Y(f(t1) + slope * (0.35 - t1)), x2: X(4.6), y2: Y(f(t1) + slope * (4.6 - t1)) }
</script>

<template>
  <svg viewBox="0 0 410 315" class="fig">
    <VecArrow :x1="50" :y1="290" :x2="400" :y2="290" :w="1.8" />
    <VecArrow :x1="50" :y1="290" :x2="50" :y2="25" :w="1.8" />
    <text x="402" y="310" text-anchor="end" style="fill: var(--c-sub)">時刻</text>
    <SvgTex :x="30" :y="34" t="*x*" />
    <SvgTex :x="30" :y="308" t="O" />
    <path class="curve" :d="curve" />

    <template v-if="mode === 'secant'">
      <path class="aux" :d="`M${P1[0]} ${P1[1]} L${P1[0]} 290 M${P2[0]} ${P2[1]} L${P2[0]} 290 M${P1[0]} ${P1[1]} L${P2[0]} ${P1[1]}`" />
      <line v-bind="sec" style="stroke: var(--c-vel)" stroke-width="2.4" />
      <circle :cx="P1[0]" :cy="P1[1]" r="5" class="dot" />
      <circle :cx="P2[0]" :cy="P2[1]" r="5" class="dot" />
      <SvgTex :x="P1[0]" :y="310" t="*t*" anchor="middle" />
      <SvgTex :x="P2[0]" :y="310" t="*t*+Δ*t*" anchor="middle" />
      <SvgTex :x="(P1[0] + P2[0]) / 2" :y="P1[1] + 20" t="Δ*t*" anchor="middle" />
      <SvgTex :x="P2[0] + 9" :y="(P1[1] + P2[1]) / 2 + 6" t="Δ*x*" />
      <SvgTex :x="150" :y="150" t="傾き ＝ Δ*x* / Δ*t*" color="var(--c-vel)" :size="16" anchor="middle" />
    </template>

    <template v-else>
      <g v-for="c in fading" :key="c.tb" :opacity="c.o">
        <line :x1="c.x1" :y1="c.y1" :x2="c.x2" :y2="c.y2" style="stroke: var(--c-aux)" stroke-width="1.8" />
        <circle :cx="X(c.tb)" :cy="Y(f(c.tb))" r="4" style="fill: var(--c-aux)" />
      </g>
      <line v-bind="tan" style="stroke: var(--c-vel)" stroke-width="2.8" />
      <path class="aux" :d="`M${P1[0]} ${P1[1]} L${P1[0]} 290`" />
      <circle :cx="P1[0]" :cy="P1[1]" r="5" class="dot" />
      <SvgTex :x="P1[0]" :y="310" t="*t*" anchor="middle" />
      <SvgTex :x="304" :y="264" t="接線（傾き ＝ *v*_{x}）" color="var(--c-vel)" :size="16" anchor="middle" />
      <SvgTex :x="150" :y="120" t="Δ*t* → 0" color="var(--c-sub)" :size="16" anchor="middle" />
    </template>
  </svg>
</template>
