<!-- 第1回：直線運動の v–t グラフと加速度の符号 -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const w = 1.05
const f = (t: number) => 1.1 * Math.sin(w * (t - 0.9))
const df = (t: number) => 1.1 * w * Math.cos(w * (t - 0.9))
const tEnd = 0.9 + (1.5 * Math.PI) / w
const X = (t: number) => 50 + t * 62
const Y = (v: number) => 165 - v * 70
const curve = fnPath(f, 0, tEnd, X, Y)
const b = [0, 0.9, 0.9 + (0.5 * Math.PI) / w, 0.9 + Math.PI / w, tEnd]
const bands = [0, 1, 2, 3].map(i => ({
  x: X(b[i]),
  w: X(b[i + 1]) - X(b[i]),
  up: i % 2 === 1,
}))
const t0 = 1.55
const tan = [0.95, 2.15].map(t => [X(t), Y(f(t0) + df(t0) * (t - t0))])
</script>

<template>
  <svg viewBox="0 0 410 300" class="fig">
    <g v-for="(r, k) in bands" :key="k">
      <rect :x="r.x" y="46" :width="r.w" height="230" :fill="r.up ? '#e3eefa' : '#fbeae7'" />
      <text :x="r.x + r.w / 2" y="40" text-anchor="middle" :style="{ fontSize: '14px', fill: r.up ? 'var(--c-vel)' : 'var(--c-acc)' }">{{ r.up ? '速さ増' : '速さ減' }}</text>
    </g>
    <VecArrow :x1="50" :y1="165" :x2="402" :y2="165" :w="1.8" />
    <VecArrow :x1="50" :y1="290" :x2="50" :y2="14" :w="1.8" />
    <SvgTex :x="396" :y="186" t="*t*" />
    <SvgTex :x="20" :y="24" t="*v*_{x}" />
    <SvgTex :x="32" :y="170" t="O" />
    <path class="curve" :d="curve" />
    <line :x1="tan[0][0]" :y1="tan[0][1]" :x2="tan[1][0]" :y2="tan[1][1]" style="stroke: var(--c-acc)" stroke-width="2.6" />
    <circle :cx="X(t0)" :cy="Y(f(t0))" r="5" class="dot" />
    <SvgTex :x="X(t0) - 12" :y="Y(f(t0)) - 16" t="傾き ＝ *a*_{x}" color="var(--c-acc)" :size="16" anchor="end" />
  </svg>
</template>
