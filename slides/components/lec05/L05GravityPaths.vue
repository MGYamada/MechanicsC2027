<!-- 第5回：重力のもとで、点 A から点 B まで3通りの経路を通る -->
<script setup lang="ts">
import type { Pt } from '../../utils/plot'
import { bezPath } from '../../utils/plot'

const A: Pt = [120, 62]
const B: Pt = [352, 214]
const p2 = bezPath([A, [300, 40], [380, 110], B])
const p3 = bezPath([A, [110, 190], [200, 250], B])
</script>

<template>
  <svg viewBox="0 0 420 280" class="fig">
    <path class="aux" :d="`M48 ${A[1]} L${A[0]} ${A[1]} M48 ${B[1]} L${B[0]} ${B[1]}`" />
    <VecArrow :x1="48" :y1="262" :x2="48" :y2="14" :w="1.8" />
    <line x1="30" y1="262" x2="404" y2="262" style="stroke: var(--c-ink)" stroke-width="1.8" stroke-linecap="round" />
    <SvgTex :x="28" :y="24" t="*y*" />
    <SvgTex :x="42" :y="A[1] + 6" t="*y*_{\rm A}" anchor="end" />
    <SvgTex :x="42" :y="B[1] + 6" t="*y*_{\rm B}" anchor="end" />
    <path :d="p2" fill="none" style="stroke: var(--c-hl)" stroke-width="2.4" />
    <path :d="p3" fill="none" style="stroke: var(--c-vel)" stroke-width="2.4" />
    <line :x1="A[0]" :y1="A[1]" :x2="B[0]" :y2="B[1]" style="stroke: var(--c-ink)" stroke-width="2.4" />
    <circle :cx="A[0]" :cy="A[1]" r="5" class="dot" />
    <circle :cx="B[0]" :cy="B[1]" r="5" class="dot" />
    <text x="102" y="50" style="font-size: 17px">A</text>
    <text x="362" y="234" style="font-size: 17px">B</text>
    <circle cx="236" cy="138" r="7" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
    <VecArrow :x1="236" :y1="145" :x2="236" :y2="190" color="var(--c-force)" :w="3" />
    <SvgTex :x="244" :y="182" t="*m***g**" color="var(--c-force)" />
  </svg>
</template>
