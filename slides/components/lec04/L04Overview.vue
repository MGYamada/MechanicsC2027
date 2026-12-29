<!-- 第4回：復元力・抵抗力・周期的な外力による振動の概観（x–t グラフ） -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const W = 294
const w = (2 * Math.PI) / 4
const panels = [
  { title: '復元力', desc: '単振動', f: (t: number) => Math.cos(w * t) },
  { title: '＋ 抵抗力', desc: '減衰振動', f: (t: number) => Math.exp(-0.3 * t) * Math.cos(w * t) },
  { title: '＋ 外力', desc: '強制振動・共振', f: (t: number) => (1 - Math.exp(-0.45 * t)) * Math.sin(w * t) },
].map((p, k) => {
  const x0 = 26 + k * W
  return { ...p, x0, d: fnPath(p.f, 0, 10, t => x0 + t * 13, v => 62 - v * 38, 160) }
})
const pc = 'var(--slidev-theme-primary)'
</script>

<template>
  <svg viewBox="0 0 883 122" class="fig">
    <g v-for="p in panels" :key="p.x0">
      <VecArrow :x1="p.x0" :y1="62" :x2="p.x0 + 138" :y2="62" :w="1.5" :head="8" />
      <VecArrow :x1="p.x0" :y1="114" :x2="p.x0" :y2="8" :w="1.5" :head="8" />
      <SvgTex :x="p.x0 - 16" :y="18" t="*x*" :size="15" />
      <SvgTex :x="p.x0 + 130" :y="80" t="*t*" :size="15" />
      <path :d="p.d" fill="none" style="stroke: var(--c-ink)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
      <text :x="p.x0 + 152" y="54" :style="{ fill: pc, fontSize: '16px', fontWeight: 700 }">{{ p.title }}</text>
      <text :x="p.x0 + 152" y="80" style="font-size: 15px">{{ p.desc }}</text>
    </g>
  </svg>
</template>
