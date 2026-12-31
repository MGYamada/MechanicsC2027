<script setup lang="ts">
import { fnPath } from '../../utils/plot'

// 両端と質点の平衡位置を等間隔にとり、横軸を位置、縦軸を縦振動の変位とする。
const X = (j: number) => 62 + 54 * j
const displacement = (n: number, j: number) => Math.sin(n * Math.PI * j / 6)
const Y = (u: number) => 54 - 39 * u
const modes = [1, 2, 5].map(n => ({
  n, path: fnPath(j => displacement(n, j), 0, 6, X, Y, 180),
}))
</script>

<template>
  <svg viewBox="0 0 413 353" class="fig" role="img" aria-label="固定端の間にある5質点の変位。第1、第2、第5の基準振動での符号の違い">
    <g v-for="({n,path},i) in modes" :key="n" :transform="'translate(0 '+(i*111)+')'">
      <SvgTex :x="3" :y="59" :t="'*n* = '+n" />
      <path d="M62 54H386" stroke="var(--c-aux)" />
      <path :d="path" class="aux" />
      <g v-for="j in 5" :key="j">
        <line :x1="X(j)" :x2="X(j)" y1="54" :y2="Y(displacement(n,j))" stroke="var(--c-vel)" stroke-width="2" />
        <circle :cx="X(j)" :cy="Y(displacement(n,j))" r="5" fill="var(--c-vel)" />
      </g>
      <rect v-for="k in [0,6]" :key="k" :x="X(k)-4" y="50" width="8" height="8" fill="var(--c-ink)" />
    </g>
    <SvgTex v-for="j in [0,1,2,3,4,5,6]" :key="j" :x="X(j)" :y="341" :t="String(j)" anchor="middle" />
    <SvgTex :x="404" :y="341" t="*j*" />
  </svg>
</template>
