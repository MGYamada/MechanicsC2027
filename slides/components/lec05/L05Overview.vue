<!-- 第5回：仕事 → 運動エネルギーの変化 → 位置エネルギーのグラフ、という流れの概観 -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'
import { well } from '../../utils/pot'

const pc = 'var(--slidev-theme-primary)'
const X3 = (u: number) => 592 + (u - 0.3) * 38
const Y3 = (w: number) => 100 - w * 58
const curve = fnPath(well, 0.42, 3.5, X3, Y3, 120)
</script>

<template>
  <svg viewBox="0 0 883 122" class="fig">
    <!-- 仕事 -->
    <line x1="10" y1="92" x2="140" y2="92" style="stroke: var(--c-ink)" stroke-width="1.6" stroke-linecap="round" />
    <rect x="18" y="64" width="38" height="28" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
    <rect x="96" y="64" width="38" height="28" fill="none" class="aux" />
    <VecArrow :x1="56" :y1="78" :x2="92" :y2="78" color="var(--c-force)" :w="3" :head="10" />
    <VecArrow :x1="37" :y1="108" :x2="115" :y2="108" :w="1.6" :head="9" />
    <text x="148" y="56" :style="{ fill: pc, fontSize: '16px', fontWeight: 700 }">仕事</text>
    <text x="148" y="82" style="font-size: 14px">力 × 動いた距離</text>

    <!-- 運動エネルギー -->
    <line x1="296" y1="92" x2="426" y2="92" style="stroke: var(--c-ink)" stroke-width="1.6" stroke-linecap="round" />
    <circle cx="310" cy="82" r="10" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
    <VecArrow :x1="322" :y1="82" :x2="344" :y2="82" color="var(--c-vel)" :w="2.6" :head="9" />
    <circle cx="372" cy="82" r="10" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
    <VecArrow :x1="384" :y1="82" :x2="426" :y2="82" color="var(--c-vel)" :w="2.6" :head="10" />
    <text x="434" y="56" :style="{ fill: pc, fontSize: '16px', fontWeight: 700 }">運動エネルギー</text>
    <text x="434" y="82" style="font-size: 14px">仕事の分だけ変わる</text>

    <!-- 位置エネルギーのグラフ -->
    <VecArrow :x1="586" :y1="106" :x2="718" :y2="106" :w="1.5" :head="8" />
    <VecArrow :x1="586" :y1="106" :x2="586" :y2="6" :w="1.5" :head="8" />
    <line x1="586" :y1="Y3(0.55)" x2="712" :y2="Y3(0.55)" style="stroke: var(--c-hl)" stroke-width="2" />
    <path :d="curve" fill="none" style="stroke: var(--c-ink)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
    <text x="728" y="56" :style="{ fill: pc, fontSize: '16px', fontWeight: 700 }">位置エネルギー</text>
    <text x="728" y="82" style="font-size: 14px">グラフから運動を読む</text>
  </svg>
</template>
