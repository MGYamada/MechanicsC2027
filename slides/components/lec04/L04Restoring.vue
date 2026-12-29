<!-- 第4回：ばねにつけた物体が受ける復元力（伸び・自然の長さ・縮み） -->
<script setup lang="ts">
import { springPath } from '../../utils/plot'

const rows = [
  { yf: 84, cx: 300, cap: '(a) 伸びているとき（*x* > 0）', dir: -1 },
  { yf: 184, cx: 230, cap: '(b) 自然の長さ（*x* = 0）', dir: 0 },
  { yf: 284, cx: 160, cap: '(c) 縮んでいるとき（*x* < 0）', dir: 1 },
].map(r => ({ ...r, spring: springPath(34, r.yf - 18, r.cx - 25, r.yf - 18, 9, 8, 8) }))
</script>

<template>
  <svg viewBox="0 0 420 300" class="fig">
    <path class="aux" d="M230 22 L230 292" />
    <text x="238" y="16" style="font-size: 14px; fill: var(--c-sub)">平衡点</text>
    <g v-for="r in rows" :key="r.yf">
      <SvgTex :x="10" :y="r.yf - 60" :t="r.cap" :size="14" />
      <rect x="24" :y="r.yf - 46" width="10" height="46" fill="#9aa5b1" />
      <Ground :x1="24" :x2="404" :y="r.yf" />
      <path :d="r.spring" fill="none" style="stroke: var(--c-ink)" stroke-width="1.6" stroke-linejoin="round" />
      <rect :x="r.cx - 25" :y="r.yf - 36" width="50" height="36" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
      <template v-if="r.dir">
        <VecArrow :x1="r.cx" :y1="r.yf - 46" :x2="r.cx + 62 * r.dir" :y2="r.yf - 46" color="var(--c-force)" :w="3" />
        <text :x="r.cx + 70 * r.dir" :y="r.yf - 41" :text-anchor="r.dir > 0 ? 'start' : 'end'" style="font-size: 14px; fill: var(--c-force)">復元力</text>
      </template>
      <text v-else :x="r.cx + 34" :y="r.yf - 41" style="font-size: 14px; fill: var(--c-sub)">力はゼロ</text>
    </g>
  </svg>
</template>
