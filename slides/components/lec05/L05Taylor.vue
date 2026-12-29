<!-- 第5回：平衡点 x0 のまわりで、位置エネルギーを2次式（放物線）で近似する -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'
import { well } from '../../utils/pot'

const X = (u: number) => 55 + (u - 0.3) * 103
const Y = (w: number) => 250 - (w + 0.35) * 105
const curve = fnPath(well, 0.36, 3.6, X, Y, 200)
const par = fnPath(u => 1.44 * (u - 1) ** 2, 0.36, 2.08, X, Y, 120)
const x0 = X(1)
</script>

<template>
  <svg viewBox="0 0 410 284" class="fig">
    <path class="aux" :d="`M${x0} ${Y(0)} L${x0} 250`" />
    <VecArrow :x1="55" :y1="250" :x2="402" :y2="250" :w="1.8" />
    <VecArrow :x1="55" :y1="250" :x2="55" :y2="12" :w="1.8" />
    <SvgTex :x="34" :y="24" t="*U*" />
    <SvgTex :x="396" :y="270" t="*x*" />
    <SvgTex :x="38" :y="266" t="O" />
    <SvgTex :x="x0" :y="271" t="*x*_{0}" anchor="middle" />
    <path :d="par" fill="none" style="stroke: var(--c-hl)" stroke-width="2.2" stroke-dasharray="7 4" />
    <path class="curve" :d="curve" />
    <circle :cx="x0" :cy="Y(0)" r="4.5" class="dot" />

    <line x1="268" y1="36" x2="294" y2="36" style="stroke: var(--c-ink)" stroke-width="2.4" />
    <SvgTex :x="302" :y="41" t="*U*(*x*)" :size="15" />
    <line x1="268" y1="60" x2="294" y2="60" style="stroke: var(--c-hl)" stroke-width="2.2" stroke-dasharray="7 4" />
    <text x="302" y="65" style="font-size: 14px">2次までの近似</text>
  </svg>
</template>
