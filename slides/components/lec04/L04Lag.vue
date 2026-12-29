<!-- 第4回：定常振動の位相の遅れ δ と、外力の角振動数 Ω の関係 -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'
import { steady } from '../../utils/osc'

const X = (r: number) => 55 + 150 * r
const Y = (d: number) => 250 - (190 * d) / Math.PI
const curves = [
  { z: 0.4, label: '*γ* = 0.4*ω*_{0}', color: 'var(--c-vel)' },
  { z: 0.1, label: '*γ* = 0.1*ω*_{0}', color: 'var(--c-hl)' },
].map(c => ({ ...c, d: fnPath(r => steady(c.z, r).delta, 0, 2.28, X, Y, 400) }))
const legend = [...curves].reverse()
</script>

<template>
  <svg viewBox="0 0 410 290" class="fig">
    <path class="aux" :d="`M${X(1)} 40 L${X(1)} 250 M55 ${Y(Math.PI)} L396 ${Y(Math.PI)} M55 ${Y(Math.PI / 2)} L396 ${Y(Math.PI / 2)}`" />
    <VecArrow :x1="55" :y1="250" :x2="402" :y2="250" :w="1.8" />
    <VecArrow :x1="55" :y1="250" :x2="55" :y2="12" :w="1.8" />
    <SvgTex :x="34" :y="24" t="*δ*" />
    <SvgTex :x="390" :y="272" t="*Ω*" />
    <SvgTex :x="38" :y="268" t="O" />
    <SvgTex :x="X(1)" :y="272" t="*ω*_{0}" anchor="middle" />
    <SvgTex :x="48" :y="Y(Math.PI) + 6" t="*π*" anchor="end" />
    <SvgTex :x="48" :y="Y(Math.PI / 2) + 6" t="*π*/2" anchor="end" :size="16" />
    <path v-for="c in curves" :key="c.z" :d="c.d" fill="none" :style="{ stroke: c.color }" stroke-width="2.4" stroke-linejoin="round" />
    <circle :cx="X(1)" :cy="Y(Math.PI / 2)" r="4.5" class="dot" />

    <g v-for="(c, k) in legend" :key="c.z">
      <line x1="270" :y1="196 + 22 * k" x2="296" :y2="196 + 22 * k" :style="{ stroke: c.color }" stroke-width="2.4" />
      <SvgTex :x="304" :y="201 + 22 * k" :t="c.label" :size="14" />
    </g>
  </svg>
</template>
