<!-- 第3回：等加速度運動。同じ時間ごとの位置と速度 -->
<script setup lang="ts">
const xs = [0, 1, 2, 3, 4].map(k => 30 + 14 * k + 12 * k * k)
const shades = ['#c5cad0', '#9aa1a9', '#6f7780', '#454d57', '#1f2933']
const rows = [0, 1, 2, 3].map(k => ({
  y: 168 + 26 * k,
  x2: 142 + 70 * k,
  label: ['*t* = 0', 'Δ*t*', '2Δ*t*', '3Δ*t*'][k],
}))
</script>

<template>
  <svg viewBox="0 0 420 300" class="fig">
    <text x="10" y="22" style="font-size: 15px">(a) 同じ時間ごとの位置</text>
    <line x1="14" y1="62" x2="406" y2="62" style="stroke: var(--c-aux)" stroke-width="1.5" />
    <circle v-for="(x, k) in xs" :key="k" :cx="x" cy="62" r="8" :fill="shades[k]" />
    <text x="210" y="96" text-anchor="middle" style="font-size: 14px; fill: var(--c-sub)">間隔が、同じ長さずつ広がる</text>

    <text x="10" y="130" style="font-size: 15px">(b) 同じ時間ごとの速度</text>
    <path class="aux" :d="rows.map(r => `M${r.x2} 156 L${r.x2} 274`).join(' ')" />
    <g v-for="r in rows" :key="r.y">
      <SvgTex :x="60" :y="r.y + 5" :t="r.label" :size="15" anchor="end" />
      <VecArrow :x1="72" :y1="r.y" :x2="r.x2" :y2="r.y" color="var(--c-vel)" :w="3" />
    </g>
    <SvgTex :x="107" :y="159" t="**v**_{0}" :size="16" anchor="middle" color="var(--c-vel)" />
    <g v-for="k in 3" :key="`a${k}`">
      <VecArrow :x1="72 + 70 * k" :y1="274" :x2="142 + 70 * k" :y2="274" color="var(--c-acc)" :w="2.4" :head="10" />
      <SvgTex :x="107 + 70 * k" :y="295" t="**a**Δ*t*" :size="15" anchor="middle" color="var(--c-acc)" />
    </g>
  </svg>
</template>
