<!-- 第2回：力と加速度の関係。力を2倍にした場合と、質量を2倍にした場合 -->
<script setup lang="ts">
const rows = [
  { y: 82, title: '(a) 質量 *m* の台車を、力 **F** で引く', h: 28, m: '*m*', f: 60, fl: '**F**', a: 50, al: '**a**' },
  { y: 182, title: '(b) 力を2倍にする　→　加速度は2倍', h: 28, m: '*m*', f: 120, fl: '2**F**', a: 100, al: '2**a**' },
  { y: 284, title: '(c) 質量を2倍にする　→　加速度は半分', h: 36, m: '2*m*', f: 60, fl: '**F**', a: 25, al: '**a**/2' },
]
</script>

<template>
  <svg viewBox="0 0 430 298" class="fig">
    <g v-for="r in rows" :key="r.y">
      <SvgTex :x="10" :y="r.y - 66 - (r.h - 28)" :t="r.title" :size="15" />
      <Ground :x1="10" :x2="420" :y="r.y" />
      <rect x="60" :y="r.y - 8 - r.h" width="70" :height="r.h" fill="#eef1f4" style="stroke: var(--c-ink)" stroke-width="2" />
      <circle cx="76" :cy="r.y - 4.5" r="4.5" class="dot" />
      <circle cx="114" :cy="r.y - 4.5" r="4.5" class="dot" />
      <SvgTex :x="95" :y="r.y - 8 - r.h / 2 + 6" :t="r.m" anchor="middle" :size="17" />
      <VecArrow :x1="130" :y1="r.y - 8 - r.h / 2" :x2="130 + r.f" :y2="r.y - 8 - r.h / 2" color="var(--c-force)" :w="2.8" />
      <SvgTex :x="136 + r.f" :y="r.y - 8 - r.h / 2 + 6" :t="r.fl" color="var(--c-force)" />
      <VecArrow :x1="70" :y1="r.y - 18 - r.h" :x2="70 + r.a" :y2="r.y - 18 - r.h" color="var(--c-acc)" :w="2.8" />
      <SvgTex :x="76 + r.a" :y="r.y - 12 - r.h" :t="r.al" color="var(--c-acc)" />
    </g>
  </svg>
</template>
