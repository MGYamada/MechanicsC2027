<!-- 第3回：放物運動の最高点の高さ H と到達距離 D -->
<script setup lang="ts">
import { arcPath, fnPath } from '../../utils/plot'

const D = 290
const H = 120
const TAN = (4 * H) / D
const rad = Math.atan(TAN)
const h = (s: number) => s * TAN * (1 - s / D)
const path = fnPath(h, 0, D, s => 55 + s, v => 220 - v)
const tx = 55 + 70 * Math.cos(rad)
const ty = 220 - 70 * Math.sin(rad)
const arc = arcPath(55, 220, 30, 0, (rad * 180) / Math.PI)
</script>

<template>
  <svg viewBox="0 0 420 276" class="fig">
    <VecArrow :x1="55" :y1="220" :x2="406" :y2="220" :w="1.8" />
    <VecArrow :x1="55" :y1="220" :x2="55" :y2="20" :w="1.8" />
    <SvgTex :x="400" :y="241" t="*x*" />
    <SvgTex :x="34" :y="30" t="*y*" />
    <SvgTex :x="36" :y="226" t="O" />

    <path class="aux" d="M200 100 L200 220" />
    <path class="curve" :d="path" style="stroke-width: 2.2" />
    <path :d="arc" fill="none" style="stroke: var(--c-ink)" stroke-width="1.3" />
    <SvgTex :x="91" :y="213" t="*θ*" :size="16" />
    <VecArrow :x1="55" :y1="220" :x2="tx" :y2="ty" color="var(--c-vel)" :w="3" />
    <SvgTex :x="62" :y="150" t="**v**_{0}" color="var(--c-vel)" />

    <circle cx="55" cy="220" r="5" class="dot" />
    <circle cx="200" cy="100" r="5" class="dot" />
    <circle cx="345" cy="220" r="5" class="dot" />
    <SvgTex :x="200" :y="86" t="最高点（*t* = *t*_{1}）" anchor="middle" :size="15" />
    <SvgTex :x="352" :y="206" t="*t* = *t*_{2}" :size="15" />
    <SvgTex :x="208" :y="168" t="*H*" />

    <VecArrow :x1="200" :y1="246" :x2="55" :y2="246" :w="1.4" :head="9" color="var(--c-sub)" />
    <VecArrow :x1="200" :y1="246" :x2="345" :y2="246" :w="1.4" :head="9" color="var(--c-sub)" />
    <path class="aux" d="M55 226 L55 252 M345 226 L345 252" />
    <SvgTex :x="200" :y="268" t="*D*" anchor="middle" />
  </svg>
</template>
