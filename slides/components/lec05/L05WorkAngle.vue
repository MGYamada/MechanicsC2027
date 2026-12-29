<!-- 第5回：一定の力 F を受けながら、まっすぐに Δr だけ動く物体（力と変位のなす角 θ） -->
<script setup lang="ts">
import { arcPath } from '../../utils/plot'

const th = (35 * Math.PI) / 180
const ox = 124
const oy = 138
const fx = ox + 100 * Math.cos(th)
const fy = oy - 100 * Math.sin(th)
const ang = arcPath(ox, oy, 34, 0, 35)
</script>

<template>
  <svg viewBox="0 0 420 240" class="fig">
    <Ground :x1="20" :x2="404" :y="170" />
    <rect x="64" y="126" width="60" height="44" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
    <rect x="284" y="126" width="60" height="44" fill="none" class="aux" />
    <path class="aux" :d="`M${fx} ${fy} L${fx} ${oy}`" />
    <path :d="ang" fill="none" style="stroke: var(--c-ink)" stroke-width="1.3" />
    <VecArrow :x1="ox" :y1="oy" :x2="fx" :y2="oy" color="var(--c-force)" :w="2" :head="10" dash="5 4" />
    <VecArrow :x1="ox" :y1="oy" :x2="fx" :y2="fy" color="var(--c-force)" :w="3" />
    <SvgTex :x="fx + 8" :y="fy + 4" t="**F**" color="var(--c-force)" />
    <SvgTex :x="(ox + fx) / 2" :y="oy + 20" t="*F* cos *θ*" anchor="middle" :size="15" color="var(--c-force)" />
    <SvgTex :x="ox + 40" :y="oy - 8" t="*θ*" :size="16" />
    <VecArrow :x1="94" :y1="200" :x2="314" :y2="200" :w="2.4" />
    <SvgTex :x="204" :y="226" t="変位 Δ**r**（大きさ *s*）" anchor="middle" :size="15" />
  </svg>
</template>
