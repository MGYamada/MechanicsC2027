<!-- 第1回：太陽のまわりを公転する地球（質点とみなせる例） -->
<script setup lang="ts">
const S = [150, 150]
const R = 112
const th = (35 * Math.PI) / 180
const E = [S[0] + R * Math.cos(th), S[1] - R * Math.sin(th)]
const tip = [E[0] - Math.sin(th) * 46, E[1] - Math.cos(th) * 46]
</script>

<template>
  <svg viewBox="0 0 400 295" class="fig">
    <circle :cx="S[0]" :cy="S[1]" :r="R" class="aux" />
    <line :x1="S[0]" :y1="S[1]" :x2="E[0]" :y2="E[1]" style="stroke: var(--c-aux)" stroke-width="1.3" />
    <circle :cx="S[0]" :cy="S[1]" r="17" fill="#f2b134" />
    <text :x="S[0]" :y="S[1] + 37" text-anchor="middle">太陽</text>
    <VecArrow :x1="E[0]" :y1="E[1]" :x2="tip[0]" :y2="tip[1]" color="var(--c-vel)" />
    <circle :cx="E[0]" :cy="E[1]" r="5.5" style="fill: var(--c-vel)" />
    <text :x="E[0] + 12" :y="E[1] + 6">地球</text>
    <SvgTex :x="E[0] + 12" :y="E[1] + 27" t="半径 6.4×10^{3} km" :size="15" />
    <SvgTex :x="S[0]" :y="287" t="軌道半径 1.5×10^{8} km" :size="15" anchor="middle" />
  </svg>
</template>
