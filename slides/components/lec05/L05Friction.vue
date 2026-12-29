<!-- 第5回：粗い水平面の上で、点 A から点 B まで2通りの経路を通る（上から見た図） -->
<script setup lang="ts">
import type { Pt } from '../../utils/plot'
import { bez, bezPath, bezTan } from '../../utils/plot'

const A: Pt = [80, 170]
const B: Pt = [340, 170]
const P: Pt[] = [A, [120, 40], [300, 40], B]
const p2 = bezPath(P)
const q = bez(P, 0.25)
const t = bezTan(P, 0.25)
const fs: Pt = [q[0] + t[1] * 10, q[1] - t[0] * 10]
</script>

<template>
  <svg viewBox="0 0 420 246" class="fig">
    <rect x="20" y="24" width="380" height="200" rx="4" fill="#f3f5f7" style="stroke: var(--c-aux)" stroke-width="1.2" />
    <text x="30" y="214" style="font-size: 13px; fill: var(--c-sub)">粗い水平面（上から見た図）</text>
    <path :d="p2" fill="none" style="stroke: var(--c-hl)" stroke-width="2.4" />
    <line :x1="A[0]" :y1="A[1]" :x2="B[0]" :y2="B[1]" style="stroke: var(--c-ink)" stroke-width="2.4" />
    <VecArrow :x1="238" :y1="170" :x2="262" :y2="170" :w="2.4" :head="12" />
    <VecArrow :x1="198" :y1="72.5" :x2="222" :y2="72.5" :w="2.4" :head="12" color="var(--c-hl)" />
    <circle :cx="A[0]" :cy="A[1]" r="5" class="dot" />
    <circle :cx="B[0]" :cy="B[1]" r="5" class="dot" />
    <text x="62" y="192" style="font-size: 17px">A</text>
    <text x="348" y="192" style="font-size: 17px">B</text>

    <VecArrow :x1="170" :y1="160" :x2="132" :y2="160" color="var(--c-force)" :w="2.6" :head="10" />
    <text x="150" y="150" text-anchor="middle" style="font-size: 13px; fill: var(--c-force)">摩擦力</text>
    <VecArrow :x1="fs[0]" :y1="fs[1]" :x2="fs[0] - t[0] * 36" :y2="fs[1] - t[1] * 36" color="var(--c-force)" :w="2.6" :head="10" />

    <SvgTex :x="210" :y="194" t="経路 1（長さ *d*_{1}）" anchor="middle" :size="14" />
    <SvgTex :x="210" :y="58" t="経路 2（長さ *d*_{2}）" anchor="middle" :size="14" color="var(--c-hl)" />
  </svg>
</template>
