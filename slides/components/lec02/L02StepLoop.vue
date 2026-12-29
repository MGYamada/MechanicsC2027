<!-- 第2回：ある時刻の位置と速度から、少し後の位置と速度が決まる -->
<script setup lang="ts">
const boxes = [
  { y: 8, name: '時刻 *t*', sym: '**r**(*t*),　**v**(*t*)', c: 'var(--c-ink)', link: '力の法則' },
  { y: 88, name: '力', sym: '**F**(**r**, **v**, *t*)', c: 'var(--c-force)', link: '運動方程式' },
  { y: 168, name: '加速度', sym: '**a** = **F** / *m*', c: 'var(--c-acc)', link: '短い時間 Δ*t* だけ進める' },
  { y: 248, name: '時刻 *t* + Δ*t*', sym: '**r** + **v**Δ*t*,　**v** + **a**Δ*t*', c: 'var(--c-ink)', link: '' },
]
const pc = 'var(--slidev-theme-primary)'
</script>

<template>
  <svg viewBox="0 0 465 316" class="fig">
    <g v-for="b in boxes" :key="b.y">
      <rect x="30" :y="b.y" width="300" height="58" rx="8" fill="#fff" :style="{ stroke: b.c }" stroke-width="2.4" />
      <SvgTex :x="180" :y="b.y + 20" :t="b.name" :size="14" anchor="middle" :color="b.c" />
      <SvgTex :x="180" :y="b.y + 47" :t="b.sym" :size="19" anchor="middle" :color="b.c" />
      <template v-if="b.link">
        <VecArrow :x1="180" :y1="b.y + 61" :x2="180" :y2="b.y + 77" :w="2" :head="9" />
        <SvgTex :x="194" :y="b.y + 75" :t="b.link" :size="14" color="var(--c-sub)" />
      </template>
    </g>
    <path d="M330 277 L392 277 L392 37" :style="{ fill: 'none', stroke: pc }" stroke-width="2.2" stroke-linejoin="round" />
    <VecArrow :x1="392" :y1="37" :x2="334" :y2="37" :color="pc" :w="2.2" :head="10" />
    <text x="401" y="162" :style="{ fill: pc, fontSize: '15px' }">くり返す</text>
  </svg>
</template>
