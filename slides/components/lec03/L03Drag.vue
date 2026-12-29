<!-- 第3回：流体中を動く物体が受ける抵抗力（速いほど大きい） -->
<script setup lang="ts">
const rows = [
  { y: 75, cap: '(a) 遅いとき', v: 60, f: 45 },
  { y: 195, cap: '(b) 速いとき', v: 140, f: 105 },
]
</script>

<template>
  <svg viewBox="0 0 420 240" class="fig">
    <g v-for="r in rows" :key="r.y">
      <rect x="10" :y="r.y - 37" width="400" height="74" rx="6" fill="#eef4fa" />
      <text x="10" :y="r.y - 46" style="font-size: 15px">{{ r.cap }}</text>
      <circle cx="210" :cy="r.y" r="20" fill="#fff" style="stroke: var(--c-ink)" stroke-width="2" />
      <VecArrow :x1="232" :y1="r.y" :x2="232 + r.v" :y2="r.y" color="var(--c-vel)" :w="3" />
      <VecArrow :x1="188" :y1="r.y" :x2="188 - r.f" :y2="r.y" color="var(--c-force)" :w="3" />
      <SvgTex :x="232 + r.v / 2" :y="r.y - 12" t="**v**" anchor="middle" color="var(--c-vel)" />
      <SvgTex :x="188 - r.f / 2" :y="r.y - 12" t="−*b***v**" anchor="middle" color="var(--c-force)" />
    </g>
    <text x="402" y="104" text-anchor="end" style="font-size: 13px; fill: var(--c-sub)">流体（空気や水）</text>
  </svg>
</template>
