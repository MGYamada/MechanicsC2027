<!-- 第3回：一定の力による運動と、重力＋抵抗力による運動の対比（v–t グラフ） -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const X = (t: number) => 531 + t * 29
const Y = (v: number) => 118 - v * 80
const curve = fnPath(t => 1 - Math.exp(-t), 0, 5, X, Y)
const pc = 'var(--slidev-theme-primary)'
</script>

<template>
  <svg viewBox="0 0 883 132" class="fig">
    <!-- 一定の力 -->
    <VecArrow :x1="90" :y1="118" :x2="250" :y2="118" :w="1.6" :head="9" />
    <VecArrow :x1="90" :y1="118" :x2="90" :y2="10" :w="1.6" :head="9" />
    <SvgTex :x="72" :y="22" t="*v*" :size="16" />
    <SvgTex :x="256" :y="123" t="*t*" :size="16" />
    <line x1="90" y1="118" x2="232" y2="30" style="stroke: var(--c-vel)" stroke-width="3" stroke-linecap="round" />
    <text x="284" y="62" :style="{ fill: pc, fontSize: '17px', fontWeight: 700 }">一定の力</text>
    <text x="284" y="90" style="font-size: 15px">速度は変わり続ける</text>

    <!-- 重力と抵抗力 -->
    <path class="aux" d="M531 38 L684 38" />
    <VecArrow :x1="531" :y1="118" :x2="691" :y2="118" :w="1.6" :head="9" />
    <VecArrow :x1="531" :y1="118" :x2="531" :y2="10" :w="1.6" :head="9" />
    <SvgTex :x="497" :y="22" t="*v*" :size="16" />
    <SvgTex :x="697" :y="123" t="*t*" :size="16" />
    <SvgTex :x="524" :y="43" t="*v*_{∞}" :size="16" anchor="end" />
    <path :d="curve" fill="none" style="stroke: var(--c-vel)" stroke-width="3" stroke-linecap="round" />
    <text x="724" y="62" :style="{ fill: pc, fontSize: '17px', fontWeight: 700 }">重力と抵抗力</text>
    <text x="724" y="90" style="font-size: 15px">終端速度に近づく</text>
  </svg>
</template>
