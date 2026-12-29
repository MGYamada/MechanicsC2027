<!-- 第4回：共振曲線（外力の振幅を一定にしたときの、定常振動の振幅と外力の角振動数の関係） -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'
import { steady } from '../../utils/osc'

const X = (r: number) => 55 + 150 * r
const Y = (a: number) => 250 - 42 * a
const curves = [
  { z: 1, label: '*γ* = *ω*_{0}', color: 'var(--c-sub)', dash: '6 4' },
  { z: 0.4, label: '*γ* = 0.4*ω*_{0}', color: 'var(--c-vel)', dash: '' },
  { z: 0.2, label: '*γ* = 0.2*ω*_{0}', color: 'var(--c-ink)', dash: '' },
  { z: 0.1, label: '*γ* = 0.1*ω*_{0}', color: 'var(--c-hl)', dash: '' },
].map(c => ({ ...c, d: fnPath(r => steady(c.z, r).A, 0, 2.28, X, Y, 400) }))
const legend = [...curves].reverse()
</script>

<template>
  <svg viewBox="0 0 410 290" class="fig">
    <path class="aux" :d="`M${X(1)} 20 L${X(1)} 250`" />
    <VecArrow :x1="55" :y1="250" :x2="402" :y2="250" :w="1.8" />
    <VecArrow :x1="55" :y1="250" :x2="55" :y2="12" :w="1.8" />
    <SvgTex :x="34" :y="24" t="*A*" />
    <SvgTex :x="390" :y="272" t="*Ω*" />
    <SvgTex :x="38" :y="268" t="O" />
    <SvgTex :x="X(1)" :y="272" t="*ω*_{0}" anchor="middle" />
    <SvgTex :x="49" :y="Y(1) + 5" t="*F*_{0}/*k*" anchor="end" :size="14" />
    <path v-for="c in curves" :key="c.z" :d="c.d" fill="none" :style="{ stroke: c.color }" stroke-width="2.4" :stroke-dasharray="c.dash" stroke-linejoin="round" />

    <text x="284" y="34" style="font-size: 14px; fill: var(--c-sub)">抵抗の強さ</text>
    <g v-for="(c, k) in legend" :key="c.z">
      <line x1="284" :y1="54 + 22 * k" x2="310" :y2="54 + 22 * k" :style="{ stroke: c.color }" stroke-width="2.4" :stroke-dasharray="c.dash" />
      <SvgTex :x="318" :y="59 + 22 * k" :t="c.label" :size="14" />
    </g>
  </svg>
</template>
