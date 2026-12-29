<!-- 第5回：ばねの位置エネルギー U = kx²/2 と、振幅 A の単振動の力学的エネルギー E -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const X = (x: number) => 205 + 150 * x
const Y = (u: number) => 250 - 150 * u
const par = fnPath(x => x * x, -1.2, 1.2, X, Y, 120)
const xk = X(0.55)
const yk = Y(0.55 * 0.55)
</script>

<template>
  <svg viewBox="0 0 410 280" class="fig">
    <path class="aux" :d="`M${X(-1)} ${Y(1)} L${X(-1)} 250 M${X(1)} ${Y(1)} L${X(1)} 250`" />
    <VecArrow :x1="18" :y1="250" :x2="402" :y2="250" :w="1.8" />
    <VecArrow :x1="205" :y1="260" :x2="205" :y2="12" :w="1.8" />
    <SvgTex :x="216" :y="24" t="*U*" />
    <SvgTex :x="396" :y="270" t="*x*" />
    <SvgTex :x="205" :y="275" t="O" anchor="middle" :size="16" />
    <SvgTex :x="X(-1)" :y="272" t="−*A*" anchor="middle" />
    <SvgTex :x="X(1)" :y="272" t="*A*" anchor="middle" />
    <line x1="22" :y1="Y(1)" x2="392" :y2="Y(1)" style="stroke: var(--c-hl)" stroke-width="2.2" />
    <SvgTex :x="26" :y="Y(1) - 8" t="*E*" color="var(--c-hl)" />
    <path class="curve" :d="par" />
    <line :x1="xk" :y1="yk" :x2="xk" y2="250" style="stroke: var(--c-ink)" stroke-width="2.2" />
    <line :x1="xk" :y1="yk" :x2="xk" :y2="Y(1)" style="stroke: var(--c-vel)" stroke-width="3.2" />
    <circle :cx="xk" :cy="yk" r="4.5" class="dot" />
    <circle :cx="X(-1)" :cy="Y(1)" r="4.5" class="dot" />
    <circle :cx="X(1)" :cy="Y(1)" r="4.5" class="dot" />
    <SvgTex :x="xk + 9" :y="(yk + Y(1)) / 2 + 6" t="*K*" color="var(--c-vel)" />
    <SvgTex :x="xk + 9" :y="(yk + 250) / 2 + 8" t="*U*" />
  </svg>
</template>
