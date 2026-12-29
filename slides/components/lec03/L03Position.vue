<!-- 第3回：落下距離の時間変化。はじめは等加速度、あとは等速 -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const X = (t: number) => 55 + t * 72
const Y = (y: number) => 250 - y * 60
const curve = fnPath(t => t - (1 - Math.exp(-t)), 0, 4.5, X, Y)
const para = fnPath(t => (t * t) / 2, 0, 1.7, X, Y)
</script>

<template>
  <svg viewBox="0 0 410 290" class="fig">
    <path class="aux" :d="`M${X(1)} 250 L${X(4.5)} ${Y(3.5)}`" style="stroke: var(--c-vel); stroke-width: 1.8" />
    <path class="aux" :d="para" style="stroke: var(--c-acc); stroke-width: 1.8" />
    <VecArrow :x1="55" :y1="250" :x2="402" :y2="250" :w="1.8" />
    <VecArrow :x1="55" :y1="250" :x2="55" :y2="16" :w="1.8" />
    <SvgTex :x="34" :y="26" t="*y*" />
    <SvgTex :x="396" :y="270" t="*t*" />
    <SvgTex :x="38" :y="266" t="O" />
    <path class="curve" :d="curve" />
    <SvgTex :x="X(1)" :y="270" t="*τ*" anchor="middle" />
    <SvgTex :x="166" :y="152" t="½ *gt*^{2}" anchor="middle" :size="16" color="var(--c-acc)" />
    <SvgTex :x="322" :y="126" t="*v*_{∞}(*t* − *τ*)" :size="16" color="var(--c-vel)" />
  </svg>
</template>
