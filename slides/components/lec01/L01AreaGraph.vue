<!--
  第1回：グラフの面積と積分。
    mode="a"  a–t グラフの面積 ＝ 速度の変化
    mode="v"  v–t グラフの符号つき面積 ＝ 変位
-->
<script setup lang="ts">
import { areaPath, fnPath } from '../../utils/plot'

const props = withDefaults(defineProps<{ mode?: 'a' | 'v' }>(), { mode: 'a' })

const X = (t: number) => 50 + t * 60
const isA = props.mode === 'a'
const y0 = isA ? 250 : 150
const f = isA
  ? (t: number) => 1.3 + 0.7 * Math.sin(1.1 * t - 0.4)
  : (t: number) => 1.7 - 0.12 * t * t
const Y = isA ? (v: number) => y0 - v * 75 : (v: number) => y0 - v * 55
const ta = isA ? 1.0 : 0.8
const tb = isA ? 4.4 : 5.2
const tz = Math.sqrt(1.7 / 0.12) // v–t グラフが横軸を横切る時刻
const curve = fnPath(f, 0, 5.6, X, Y)
const pos = isA ? areaPath(f, ta, tb, X, Y) : areaPath(f, ta, tz, X, Y)
const neg = isA ? '' : areaPath(f, tz, tb, X, Y)
</script>

<template>
  <svg :viewBox="isA ? '0 0 410 290' : '0 0 410 285'" class="fig">
    <path :d="pos" :style="{ fill: isA ? 'var(--c-acc)' : 'var(--c-vel)' }" opacity="0.2" />
    <path v-if="neg" :d="neg" style="fill: var(--c-acc)" opacity="0.2" />
    <path class="aux" :d="`M${X(ta)} ${Y(f(ta))} L${X(ta)} ${y0} M${X(tb)} ${Y(f(tb))} L${X(tb)} ${y0}`" />
    <VecArrow :x1="50" :y1="y0" :x2="402" :y2="y0" :w="1.8" />
    <VecArrow :x1="50" :y1="isA ? 250 : 275" :x2="50" :y2="16" :w="1.8" />
    <SvgTex :x="396" :y="y0 + 21" t="*t*^{′}" />
    <SvgTex :x="20" :y="26" :t="isA ? '*a*_{x}' : '*v*_{x}'" />
    <SvgTex :x="32" :y="y0 + (isA ? 20 : 5)" t="O" />
    <path class="curve" :d="curve" :style="{ stroke: isA ? 'var(--c-acc)' : 'var(--c-vel)' }" />
    <SvgTex :x="X(ta)" :y="y0 + (isA ? 21 : 21)" t="*t*_{0}" anchor="middle" />
    <SvgTex :x="X(tb)" :y="isA ? y0 + 21 : y0 - 9" t="*t*" anchor="middle" />

    <template v-if="isA">
      <SvgTex :x="X(2.7)" :y="196" t="面積 ＝ *v*_{x}(*t*) − *v*_{x}(*t*_{0})" anchor="middle" :size="15" />
    </template>
    <template v-else>
      <text :x="X(2.1)" y="118" text-anchor="middle" style="font-size: 22px; fill: var(--c-vel)">＋</text>
      <text :x="X(4.65)" y="186" text-anchor="middle" style="font-size: 22px; fill: var(--c-acc)">−</text>
      <SvgTex :x="400" :y="40" t="符号つきの面積 ＝ *x*(*t*) − *x*(*t*_{0})" anchor="end" :size="15" />
    </template>
  </svg>
</template>
