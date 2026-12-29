<!-- 第5回：単振り子の位置エネルギー U = mgℓ(1 − cos θ) と、θ = 0 のまわりでの2次の近似 -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const X = (th: number) => 205 + 54 * th
const Y = (u: number) => 244 - 92 * u
const curve = fnPath(th => 1 - Math.cos(th), -3.3, 3.3, X, Y, 200)
const par = fnPath(th => (th * th) / 2, -2.07, 2.07, X, Y, 120)
</script>

<template>
  <svg viewBox="0 0 410 280" class="fig">
    <path class="aux" :d="`M${X(-Math.PI)} ${Y(2)} L${X(Math.PI)} ${Y(2)} M${X(-Math.PI)} ${Y(2)} L${X(-Math.PI)} 244 M${X(Math.PI)} ${Y(2)} L${X(Math.PI)} 244`" />
    <VecArrow :x1="12" :y1="244" :x2="402" :y2="244" :w="1.8" />
    <VecArrow :x1="205" :y1="254" :x2="205" :y2="12" :w="1.8" />
    <SvgTex :x="216" :y="24" t="*U*" />
    <SvgTex :x="396" :y="264" t="*θ*" />
    <SvgTex :x="205" :y="270" t="O" anchor="middle" :size="16" />
    <SvgTex :x="X(-Math.PI)" :y="266" t="−*π*" anchor="middle" />
    <SvgTex :x="X(Math.PI)" :y="266" t="*π*" anchor="middle" />
    <SvgTex :x="212" :y="Y(2) - 7" t="2*mgℓ*" :size="15" />
    <path :d="par" fill="none" style="stroke: var(--c-hl)" stroke-width="2.2" stroke-dasharray="7 4" />
    <path class="curve" :d="curve" />
    <SvgTex :x="296" :y="88" t="*mgℓθ*^{2}/2" anchor="end" :size="15" color="var(--c-hl)" />
    <SvgTex :x="366" :y="232" t="*mgℓ*(1 − cos *θ*)" anchor="end" :size="14" />
  </svg>
</template>
