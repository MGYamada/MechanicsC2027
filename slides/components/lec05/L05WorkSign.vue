<!-- 第5回：仕事の符号（力が変位の向きの成分をもつ／垂直／逆向きの成分をもつ） -->
<script setup lang="ts">
const pc = 'var(--slidev-theme-primary)'
const c = Math.cos((35 * Math.PI) / 180)
const s = Math.sin((35 * Math.PI) / 180)
const rows = [
  { f: 78, title: '正の仕事', sub: '力が変位の向きの成分をもつ', x2: 96 + 50 * c, dy2: -30 - 50 * s, x1: 96, dy1: -30, lx: 96 + 50 * c + 6, ly: -30 - 50 * s + 10 },
  { f: 166, title: '仕事はゼロ', sub: '力が変位に垂直', x2: 96, dy2: -70, x1: 96, dy1: -30, lx: 104, ly: -56 },
  { f: 254, title: '負の仕事', sub: '力が変位と逆向きの成分をもつ', x2: 26, dy2: -8, x1: 74, dy1: -8, lx: 28, ly: -18 },
]
</script>

<template>
  <svg viewBox="0 0 420 272" class="fig">
    <g v-for="r in rows" :key="r.f">
      <line x1="16" :y1="r.f" x2="196" :y2="r.f" style="stroke: var(--c-ink)" stroke-width="1.6" stroke-linecap="round" />
      <rect x="74" :y="r.f - 30" width="44" height="30" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
      <VecArrow :x1="128" :y1="r.f - 15" :x2="190" :y2="r.f - 15" :w="2" :head="10" />
      <SvgTex :x="159" :y="r.f - 24" t="Δ**r**" anchor="middle" :size="14" />
      <VecArrow :x1="r.x1" :y1="r.f + r.dy1" :x2="r.x2" :y2="r.f + r.dy2" color="var(--c-force)" :w="3" />
      <SvgTex :x="r.lx" :y="r.f + r.ly" t="**F**" :size="16" color="var(--c-force)" />
      <text x="212" :y="r.f - 34" :style="{ fill: pc, fontSize: '16px', fontWeight: 700 }">{{ r.title }}</text>
      <text x="212" :y="r.f - 12" style="font-size: 14px; fill: var(--c-sub)">{{ r.sub }}</text>
    </g>
  </svg>
</template>
