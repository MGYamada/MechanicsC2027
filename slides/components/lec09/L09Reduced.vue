<!-- 第9回：質量比に応じて変化する換算質量 -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'
const X = (x: number) => 57 + 40 * x
const Y = (y: number) => 238 - y * 185
const curve = fnPath(x => x/(1+x), 0, 8, X, Y)
</script>

<template>
  <svg viewBox="0 0 420 300" class="fig" role="img" aria-label="質量比に応じて変化する換算質量">
    <VecArrow :x1="41" :y1="238" :x2="402" :y2="238" :w="1.7" :head="11" />
    <VecArrow :x1="57" :y1="254" :x2="57" :y2="14" :w="1.7" :head="11" />
    <SvgTex :x="95" :y="22" t="*μ*/*m*_{1}" anchor="middle" />
    <SvgTex :x="369" :y="280" t="*m*_{2}/*m*_{1}" anchor="middle" />
    <path d="M57 53H385" class="aux" />
    <path :d="curve" class="curve" />
    <SvgTex :x="40" :y="259" t="0" anchor="middle" />
    <SvgTex :x="40" :y="59" t="1" anchor="middle" />
    <g v-for="x in [1,2]" :key="x">
      <path :d="'M57 '+Y(x/(1+x))+'H'+X(x)+'V238'" class="aux" />
      <circle :cx="X(x)" :cy="Y(x/(1+x))" r="5" fill="var(--c-vel)" />
      <SvgTex :x="X(x)" :y="263" :t="String(x)" anchor="middle" />
      <SvgTex :x="46" :y="Y(x/(1+x))+5" :t="x===1 ? '1/2' : '2/3'" anchor="end" color="var(--c-vel)" />
    </g>
    <SvgTex :x="265" :y="150" t="1 に下から近づく" anchor="middle" color="var(--slidev-theme-primary)" :size="17" />
  </svg>
</template>
