<!-- 第5回：位置エネルギーのグラフの読み方（① 高さ、② 傾き、③ 曲率） -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'
import { dWell, well } from '../../utils/pot'

const SX = 103
const SY = 105
const X = (u: number) => 55 + (u - 0.3) * SX
const Y = (w: number) => 250 - (w + 0.35) * SY
const E = 0.55
const curve = fnPath(well, 0.36, 3.6, X, Y, 200)
const par = fnPath(u => 1.44 * (u - 1) ** 2, 0.56, 1.44, X, Y, 60)
const yE = Y(E)
const xk = X(1.25)
const yk = Y(well(1.25))
// 傾き：u = 1.9 での接線
const us = 1.9
const xs = X(us)
const ys = Y(well(us))
const m = (-SY * dWell(us)) / SX
const L = Math.hypot(1, m)
const tx = 38 / L
const ty = (38 * m) / L
</script>

<template>
  <svg viewBox="0 0 410 284" class="fig">
    <VecArrow :x1="55" :y1="250" :x2="402" :y2="250" :w="1.8" />
    <VecArrow :x1="55" :y1="250" :x2="55" :y2="12" :w="1.8" />
    <SvgTex :x="34" :y="24" t="*U*" />
    <SvgTex :x="396" :y="270" t="*x*" />
    <line x1="55" :y1="yE" x2="396" :y2="yE" style="stroke: var(--c-hl)" stroke-width="2.2" />
    <SvgTex :x="49" :y="yE + 6" t="*E*" anchor="end" color="var(--c-hl)" />
    <path :d="par" fill="none" style="stroke: var(--c-acc)" stroke-width="2.2" stroke-dasharray="6 4" />
    <path class="curve" :d="curve" />

    <line :x1="xk" :y1="yk" :x2="xk" :y2="yE" style="stroke: var(--c-vel)" stroke-width="3.2" />
    <text :x="xk - 8" :y="(yk + yE) / 2 + 6" text-anchor="end" style="font-size: 17px; fill: var(--c-vel)">①</text>

    <line :x1="xs - tx" :y1="ys - ty" :x2="xs + tx" :y2="ys + ty" style="stroke: var(--c-force)" stroke-width="2.4" />
    <circle :cx="xs" :cy="ys" r="4.5" class="dot" />
    <text :x="xs + 14" :y="ys + 26" style="font-size: 17px; fill: var(--c-force)">②</text>

    <text :x="X(1)" :y="Y(0) + 21" text-anchor="middle" style="font-size: 17px; fill: var(--c-acc)">③</text>
  </svg>
</template>
