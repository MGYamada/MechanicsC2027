<!-- 第2回：運動方程式を立てて運動を決めるまでの流れ（4つの手順） -->
<script setup lang="ts">
const W = 195
const GAP = 33
const steps = [
  ['座標系と', '対象物体を選ぶ'],
  ['物体が受ける力を', 'すべて挙げる'],
  ['成分ごとに', '運動方程式を立てる'],
  ['初期条件を', '指定する'],
].map((lines, k) => ({ lines, x: 2 + k * (W + GAP), n: k + 1 }))
</script>

<template>
  <svg viewBox="0 0 883 84" class="fig">
    <g v-for="s in steps" :key="s.n">
      <rect :x="s.x" y="8" :width="W" height="68" rx="8" fill="#fff" style="stroke: var(--slidev-theme-primary)" stroke-width="2.2" />
      <circle :cx="s.x + 25" cy="42" r="14" style="fill: var(--slidev-theme-primary)" />
      <text :x="s.x + 25" y="48" text-anchor="middle" style="fill: #fff; font-size: 17px; font-weight: 700">{{ s.n }}</text>
      <text :x="s.x + 48" y="36" style="font-size: 15px">{{ s.lines[0] }}</text>
      <text :x="s.x + 48" y="59" style="font-size: 15px">{{ s.lines[1] }}</text>
      <VecArrow v-if="s.n < 4" :x1="s.x + W + 5" :y1="42" :x2="s.x + W + GAP - 4" :y2="42" :w="2.2" :head="10" />
    </g>
  </svg>
</template>
