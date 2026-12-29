<!-- 第3回：同じ速さで、角度を変えて投げたときの軌道 -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const LM = 330 // 到達距離の最大値（45°）を表す長さ
const curves = [15, 30, 45, 60, 75].map((deg) => {
  const th = (deg * Math.PI) / 180
  const R = LM * Math.sin(2 * th)
  const h = (s: number) => s * Math.tan(th) * (1 - s / R)
  const ax = 45 + R / 2
  const ay = 235 - (LM / 2) * Math.sin(th) ** 2
  return {
    deg,
    d: fnPath(h, 0, R, s => 45 + s, v => 235 - v),
    c: deg === 45 ? 'var(--c-hl)' : (deg === 30 || deg === 60) ? 'var(--c-vel)' : '#7b8794',
    w: deg === 45 ? 3.2 : 2.2,
    land: 45 + R,
    lx: deg === 15 ? 150 : ax,
    ly: deg === 15 ? 220 : ay - 8,
  }
})
</script>

<template>
  <svg viewBox="0 0 420 270" class="fig">
    <VecArrow :x1="45" :y1="235" :x2="412" :y2="235" :w="1.8" />
    <VecArrow :x1="45" :y1="235" :x2="45" :y2="40" :w="1.8" />
    <SvgTex :x="404" :y="256" t="*x*" />
    <SvgTex :x="24" :y="50" t="*y*" />
    <SvgTex :x="26" :y="252" t="O" />

    <g v-for="c in curves" :key="c.deg">
      <path :d="c.d" fill="none" :style="{ stroke: c.c }" :stroke-width="c.w" stroke-linecap="round" />
      <circle :cx="c.land" cy="235" r="4.5" :style="{ fill: c.c }" />
      <text :x="c.lx" :y="c.ly" text-anchor="middle" :style="{ fill: c.c, fontSize: '14px' }">{{ c.deg }}°</text>
    </g>
    <text x="375" y="257" text-anchor="middle" style="font-size: 14px; fill: var(--c-hl)">最大</text>
    <SvgTex :x="410" :y="26" t="*θ* と 90° − *θ* は、同じ到達距離" anchor="end" :size="14" color="var(--c-sub)" />
  </svg>
</template>
