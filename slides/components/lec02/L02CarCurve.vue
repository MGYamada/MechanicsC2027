<!-- 第2回：カーブを曲がる車（上から見た図）。中心向きの力は路面からの静止摩擦力 -->
<script setup lang="ts">
import { arcPath } from '../../utils/plot'

const O = [200, 222]
const R = 150
const a = (65 * Math.PI) / 180
const P = [O[0] + R * Math.cos(a), O[1] - R * Math.sin(a)]
const t = [-Math.sin(a), -Math.cos(a)] // 進む向き
const c = [-Math.cos(a), Math.sin(a)] // 中心向き
const tipV = [P[0] + 72 * t[0], P[1] + 72 * t[1]]
const tipF = [P[0] + 72 * c[0], P[1] + 72 * c[1]]
const road = arcPath(O[0], O[1], R, 12, 168)
const rot = (Math.atan2(t[1], t[0]) * 180) / Math.PI
</script>

<template>
  <svg viewBox="0 0 400 250" class="fig">
    <path :d="road" style="fill: none; stroke: #e3e7ec" stroke-width="30" />
    <path :d="road" class="aux" />
    <line :x1="O[0]" :y1="O[1]" :x2="P[0]" :y2="P[1]" class="aux" />
    <circle :cx="O[0]" :cy="O[1]" r="4" class="dot" />
    <SvgTex :x="190" :y="238" t="O" anchor="end" />
    <SvgTex :x="223" :y="198" t="*R*" />

    <rect :x="P[0] - 16" :y="P[1] - 9" width="32" height="18" rx="4" class="dot" :transform="`rotate(${rot} ${P[0]} ${P[1]})`" />
    <VecArrow :x1="P[0]" :y1="P[1]" :x2="tipV[0]" :y2="tipV[1]" color="var(--c-vel)" :w="2.8" />
    <VecArrow :x1="P[0]" :y1="P[1]" :x2="tipF[0]" :y2="tipF[1]" color="var(--c-force)" :w="3" />
    <SvgTex :x="tipV[0] - 8" :y="tipV[1] + 6" t="**v**" color="var(--c-vel)" anchor="end" />
    <text :x="P[0] - 30" :y="P[1] + 42" text-anchor="end" style="fill: var(--c-force); font-size: 15px">静止摩擦力</text>
    <text :x="P[0] + 20" :y="P[1] - 14">車</text>
  </svg>
</template>
