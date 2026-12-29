<!-- 第5回：U''(x0) = 0 となる平衡点の例（x⁴、−x⁴、x³） -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const pc = 'var(--slidev-theme-primary)'
const panels = [
  { f: (u: number) => 108 - 80 * u ** 4, by: 108, formula: '*U* = *cx*^{4}', verdict: '安定', note: '（単振動ではない）', arrows: [] as number[] },
  { f: (u: number) => 30 + 80 * u ** 4, by: 30, formula: '*U* = −*cx*^{4}', verdict: '不安定', note: '（どちらへも離れる）', arrows: [-1, 1] },
  { f: (u: number) => 78 - 44 * u ** 3, by: 78, formula: '*U* = *cx*^{3}', verdict: '不安定', note: '（片側へ離れる）', arrows: [-1] },
].map((p, k) => {
  const x0 = 10 + 290 * k
  const cx = x0 + 75
  return { ...p, x0, cx, d: fnPath(p.f, -1.05, 1.05, u => cx + 62 * u, v => v, 100) }
})
</script>

<template>
  <svg viewBox="0 0 883 150" class="fig">
    <g v-for="p in panels" :key="p.x0">
      <VecArrow :x1="p.x0" :y1="136" :x2="p.x0 + 152" :y2="136" :w="1.5" :head="8" />
      <VecArrow :x1="p.cx" :y1="144" :x2="p.cx" :y2="4" :w="1.5" :head="8" />
      <SvgTex :x="p.cx + 8" :y="14" t="*U*" :size="15" />
      <SvgTex :x="p.x0 + 148" :y="130" t="*x*" :size="15" />
      <path :d="p.d" fill="none" style="stroke: var(--c-ink)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
      <VecArrow v-for="a in p.arrows" :key="a" :x1="p.cx + a * 10" :y1="p.by - 8" :x2="p.cx + a * 38" :y2="p.by - 8" color="var(--c-force)" :w="2.6" :head="9" />
      <circle :cx="p.cx" :cy="p.by - 8" r="7.5" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
      <SvgTex :x="p.x0 + 166" :y="52" :t="p.formula" :size="17" />
      <text :x="p.x0 + 166" y="80" :style="{ fill: pc, fontSize: '16px', fontWeight: 700 }">{{ p.verdict }}</text>
      <text :x="p.x0 + 160" y="102" style="font-size: 13px; fill: var(--c-sub)">{{ p.note }}</text>
    </g>
  </svg>
</template>
