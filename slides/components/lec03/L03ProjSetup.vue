<!-- 第3回：放物運動の設定（座標軸、初速度、重力） -->
<script setup lang="ts">
import { arcPath, fnPath } from '../../utils/plot'

const OX = 95
const OY = 235
const D = 270
const TH = 55
const rad = (TH * Math.PI) / 180
const h = (s: number) => s * Math.tan(rad) * (1 - s / D)
const path = fnPath(h, 0, D, s => OX + s, v => OY - v)
const tx = OX + 100 * Math.cos(rad)
const ty = OY - 100 * Math.sin(rad)
const arc = arcPath(OX, OY, 36, 0, TH)
const bx = OX + 175
const by = OY - h(175)
</script>

<template>
  <svg viewBox="0 0 420 280" class="fig">
    <VecArrow :x1="OX" :y1="OY" :x2="408" :y2="OY" :w="1.8" />
    <VecArrow :x1="OX" :y1="OY" :x2="OX" :y2="18" :w="1.8" />
    <SvgTex :x="402" :y="256" t="*x*" />
    <SvgTex :x="76" :y="28" t="*y*" />
    <SvgTex :x="74" :y="252" t="O" />

    <path class="aux" :d="path" style="stroke-width: 1.8" />
    <path class="aux" :d="`M${tx} ${ty} L${tx} ${OY} M${tx} ${ty} L${OX} ${ty}`" />
    <path :d="arc" fill="none" style="stroke: var(--c-ink)" stroke-width="1.3" />
    <SvgTex :x="135" :y="225" t="*θ*" :size="16" />

    <VecArrow :x1="OX" :y1="OY" :x2="tx" :y2="ty" color="var(--c-vel)" :w="3" />
    <SvgTex :x="tx + 7" :y="ty - 5" t="**v**_{0}" color="var(--c-vel)" />
    <SvgTex :x="136" :y="256" t="*v*_{0} cos *θ*" :size="15" anchor="middle" color="var(--c-vel)" />
    <SvgTex :x="88" :y="ty + 5" t="*v*_{0} sin *θ*" :size="15" anchor="end" color="var(--c-vel)" />

    <VecArrow :x1="bx" :y1="by" :x2="bx" :y2="by + 62" color="var(--c-force)" :w="3" />
    <circle :cx="bx" :cy="by" r="7" class="dot" />
    <SvgTex :x="bx + 9" :y="by + 54" t="*m***g**" color="var(--c-force)" />
    <circle :cx="OX" :cy="OY" r="5" class="dot" />
  </svg>
</template>
