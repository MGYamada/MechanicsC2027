<!--
  第2回：斜面上の物体が受ける力と、重力の分解。
    friction  斜面に沿って上向きの摩擦力を描く
-->
<script setup lang="ts">
import { arcPath } from '../../utils/plot'

withDefaults(defineProps<{ friction?: boolean }>(), { friction: false })

type Pt = [number, number]
const th = Math.PI / 6
const A: Pt = [70, 80]
const B: Pt = [390, 80 + 320 * Math.tan(th)]
const u: Pt = [Math.cos(th), Math.sin(th)] // 斜面に沿って下向き
const n: Pt = [Math.sin(th), -Math.cos(th)] // 斜面から離れる向き
const at = (a: number, b: number, o: Pt): Pt => [o[0] + a * u[0] + b * n[0], o[1] + a * u[1] + b * n[1]]

const Q: Pt = [A[0] + 0.42 * 320, A[1] + 0.42 * 320 * Math.tan(th)]
const C = at(0, 20, Q)
const block = [at(-30, 0, Q), at(30, 0, Q), at(30, 40, Q), at(-30, 40, Q)].map(p => p.join(',')).join(' ')

const G = 100
const tipG: Pt = [C[0], C[1] + G]
const tipS = at(G * Math.sin(th), 0, C)
const tipC = at(0, -G * Math.cos(th), C)
const tipN = at(0, G * Math.cos(th), C)
const tipF = at(-40, 0, C)

const ax: Pt = [322, 60]
const axX = at(44, 0, ax)
const axY = at(0, 44, ax)

const arcB = arcPath(B[0], B[1], 46, 150, 180)
const arcC = arcPath(C[0], C[1], 38, 240, 270)
</script>

<template>
  <svg viewBox="0 0 430 286" class="fig">
    <polygon :points="`${A[0]},${A[1]} ${B[0]},${B[1]} ${A[0]},${B[1]}`" fill="#eef1f4" style="stroke: var(--c-ink)" stroke-width="2" stroke-linejoin="round" />
    <polygon :points="block" fill="#fff" style="stroke: var(--c-ink)" stroke-width="2" stroke-linejoin="round" />
    <path :d="arcB" style="fill: none; stroke: var(--c-aux)" stroke-width="1.4" />
    <SvgTex :x="B[0] - 67" :y="B[1] - 8" t="*θ*" />

    <path :d="arcC" style="fill: none; stroke: var(--c-aux)" stroke-width="1.4" />
    <SvgTex :x="C[0] - 19" :y="C[1] + 60" t="*θ*" :size="16" />
    <path class="aux" :d="`M${tipS[0]} ${tipS[1]} L${tipG[0]} ${tipG[1]} L${tipC[0]} ${tipC[1]}`" />
    <VecArrow :x1="C[0]" :y1="C[1]" :x2="tipS[0]" :y2="tipS[1]" color="var(--c-force)" :w="2" dash="6 4" />
    <VecArrow :x1="C[0]" :y1="C[1]" :x2="tipC[0]" :y2="tipC[1]" color="var(--c-force)" :w="2" dash="6 4" />
    <VecArrow :x1="C[0]" :y1="C[1]" :x2="tipG[0]" :y2="tipG[1]" color="var(--c-force)" :w="3" />
    <VecArrow :x1="C[0]" :y1="C[1]" :x2="tipN[0]" :y2="tipN[1]" color="var(--c-force)" :w="3" />
    <VecArrow v-if="friction" :x1="C[0]" :y1="C[1]" :x2="tipF[0]" :y2="tipF[1]" color="var(--c-force)" :w="3" />
    <circle :cx="C[0]" :cy="C[1]" r="4" class="dot" />

    <SvgTex :x="tipG[0] + 8" :y="tipG[1] + 10" t="*mg*" color="var(--c-force)" />
    <SvgTex :x="tipS[0] + 8" :y="tipS[1] + 14" t="*mg* sin *θ*" color="var(--c-force)" :size="16" />
    <SvgTex :x="tipC[0] - 8" :y="tipC[1] + 8" t="*mg* cos *θ*" color="var(--c-force)" :size="16" anchor="end" />
    <SvgTex :x="tipN[0] + 8" :y="tipN[1] + 4" t="*F*_{\rm N}" color="var(--c-force)" />
    <SvgTex v-if="friction" :x="tipF[0] - 7" :y="tipF[1] - 3" t="*F*_{\rm f}" color="var(--c-force)" anchor="end" />

    <VecArrow :x1="ax[0]" :y1="ax[1]" :x2="axX[0]" :y2="axX[1]" :w="1.6" :head="9" />
    <VecArrow :x1="ax[0]" :y1="ax[1]" :x2="axY[0]" :y2="axY[1]" :w="1.6" :head="9" />
    <SvgTex :x="axX[0] + 5" :y="axX[1] + 12" t="*x*" :size="16" />
    <SvgTex :x="axY[0] + 6" :y="axY[1] + 4" t="*y*" :size="16" />
  </svg>
</template>
