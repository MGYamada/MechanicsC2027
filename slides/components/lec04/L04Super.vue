<!-- 第4回：cos の解と sin の解の重ね合わせ（和も同じ周期の振動になる） -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const P = 165
const w = (2 * Math.PI) / P
const X = (s: number) => 45 + s
const Y = (v: number) => 122 - 78 * v
const c = fnPath(s => 0.8 * Math.cos(w * s), 0, 340, X, Y, 200)
const s2 = fnPath(s => 0.6 * Math.sin(w * s), 0, 340, X, Y, 200)
const sum = fnPath(s => 0.8 * Math.cos(w * s) + 0.6 * Math.sin(w * s), 0, 340, X, Y, 200)
</script>

<template>
  <svg viewBox="0 0 410 274" class="fig">
    <VecArrow :x1="45" :y1="122" :x2="402" :y2="122" :w="1.8" />
    <VecArrow :x1="45" :y1="214" :x2="45" :y2="14" :w="1.8" />
    <SvgTex :x="24" :y="24" t="*x*" />
    <SvgTex :x="396" :y="142" t="*t*" />
    <SvgTex :x="28" :y="128" t="O" />
    <path :d="c" fill="none" style="stroke: var(--c-vel)" stroke-width="1.8" stroke-dasharray="8 5" />
    <path :d="s2" fill="none" style="stroke: var(--c-hl)" stroke-width="1.8" stroke-dasharray="2.5 4" />
    <path class="curve" :d="sum" />

    <line x1="50" y1="238" x2="84" y2="238" style="stroke: var(--c-vel)" stroke-width="1.8" stroke-dasharray="8 5" />
    <SvgTex :x="92" :y="243" t="*C*_{1} cos *ω*_{0}*t*" :size="15" />
    <line x1="226" y1="238" x2="260" y2="238" style="stroke: var(--c-hl)" stroke-width="1.8" stroke-dasharray="2.5 4" />
    <SvgTex :x="268" :y="243" t="*C*_{2} sin *ω*_{0}*t*" :size="15" />
    <line x1="50" y1="262" x2="84" y2="262" style="stroke: var(--c-ink)" stroke-width="2.4" />
    <text x="92" y="267" style="font-size: 14px">2つの和（これも同じ周期の振動）</text>
  </svg>
</template>
