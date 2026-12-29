<!-- 第2回：力を座標軸の方向の成分に分ける -->
<script setup lang="ts">
import { arcPath } from '../../utils/plot'

const P = [150, 205]
const T = [320, 90]
const deg = (Math.atan2(P[1] - T[1], T[0] - P[0]) * 180) / Math.PI
const arc = arcPath(P[0], P[1], 38, 0, deg)
</script>

<template>
  <svg viewBox="0 0 440 290" class="fig">
    <VecArrow :x1="55" :y1="250" :x2="428" :y2="250" :w="1.8" />
    <VecArrow :x1="55" :y1="250" :x2="55" :y2="22" :w="1.8" />
    <SvgTex :x="36" :y="258" t="O" />
    <SvgTex :x="418" :y="272" t="*x*" />
    <SvgTex :x="34" :y="32" t="*y*" />

    <path :d="arc" style="fill: none; stroke: var(--c-aux)" stroke-width="1.4" />
    <SvgTex :x="194" :y="199" t="*θ*" />
    <VecArrow :x1="P[0]" :y1="P[1]" :x2="T[0]" :y2="P[1]" color="var(--c-force)" :w="2" dash="6 4" />
    <VecArrow :x1="T[0]" :y1="P[1]" :x2="T[0]" :y2="T[1]" color="var(--c-force)" :w="2" dash="6 4" />
    <VecArrow :x1="P[0]" :y1="P[1]" :x2="T[0]" :y2="T[1]" color="var(--c-force)" :w="3" />
    <circle :cx="P[0]" :cy="P[1]" r="5.5" class="dot" />

    <SvgTex :x="210" :y="130" t="**F**" color="var(--c-force)" :size="19" />
    <SvgTex :x="235" :y="230" t="*F*_{x} = *F* cos *θ*" color="var(--c-force)" anchor="middle" />
    <SvgTex :x="330" :y="153" t="*F*_{y} = *F* sin *θ*" color="var(--c-force)" />
  </svg>
</template>
