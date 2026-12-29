<!-- 第4回：放してから1往復するまでの5つの場面（復元力と速度の向き） -->
<script setup lang="ts">
import { springPath } from '../../utils/plot'

const xs = [1, 0, -1, 0, 1]
const vs = [0, -1, 0, 1, 0]
const num = ['①', '②', '③', '④', '⑤']
const rows = xs.map((x, k) => {
  const yf = 68 + 56 * k
  const cx = 250 + 72 * x
  return { k, yf, cx, f: -x, v: vs[k], spring: springPath(50, yf - 13, cx - 20, yf - 13, 8, 6, 6) }
})
</script>

<template>
  <svg viewBox="0 0 420 300" class="fig">
    <VecArrow :x1="56" :y1="13" :x2="90" :y2="13" color="var(--c-force)" :w="3" />
    <text x="96" y="18" style="font-size: 14px; fill: var(--c-force)">復元力</text>
    <VecArrow :x1="160" :y1="13" :x2="194" :y2="13" color="var(--c-vel)" :w="2.6" />
    <text x="200" y="18" style="font-size: 14px; fill: var(--c-vel)">速度</text>
    <path class="aux" d="M250 24 L250 296" />
    <text x="257" y="18" style="font-size: 14px; fill: var(--c-sub)">平衡点</text>
    <g v-for="r in rows" :key="r.k">
      <text x="12" :y="r.yf - 7" style="font-size: 17px">{{ num[r.k] }}</text>
      <rect x="40" :y="r.yf - 32" width="10" height="32" fill="#9aa5b1" />
      <line x1="40" :y1="r.yf" x2="406" :y2="r.yf" style="stroke: var(--c-ink)" stroke-width="1.6" stroke-linecap="round" />
      <path :d="r.spring" fill="none" style="stroke: var(--c-ink)" stroke-width="1.5" stroke-linejoin="round" />
      <rect :x="r.cx - 20" :y="r.yf - 26" width="40" height="26" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
      <VecArrow v-if="r.f" :x1="r.cx" :y1="r.yf - 36" :x2="r.cx + 52 * r.f" :y2="r.yf - 36" color="var(--c-force)" :w="3" />
      <VecArrow v-if="r.v" :x1="r.cx" :y1="r.yf - 36" :x2="r.cx + 52 * r.v" :y2="r.yf - 36" color="var(--c-vel)" :w="2.6" />
    </g>
  </svg>
</template>
