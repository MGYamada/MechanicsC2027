<!--
  第3回：重力と抵抗力を受ける落下の v–t グラフ。
    指定なし  静かに放した場合と、抵抗力がない場合（v = gt）の比較
    multi     初速度を変えた場合
-->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

defineProps<{ multi?: boolean }>()

const X = (t: number) => 55 + t * 62
const Y = (v: number) => 250 - v * 150
const up = fnPath(t => 1 - Math.exp(-t), 0, 5.3, X, Y)
const down = fnPath(t => 1 + 0.5 * Math.exp(-t), 0, 5.3, X, Y)
</script>

<template>
  <svg viewBox="0 0 410 290" class="fig">
    <path class="aux" d="M55 100 L394 100" />
    <VecArrow :x1="55" :y1="250" :x2="402" :y2="250" :w="1.8" />
    <VecArrow :x1="55" :y1="250" :x2="55" :y2="8" :w="1.8" />
    <SvgTex :x="30" :y="20" t="*v*" />
    <SvgTex :x="48" :y="105" t="*v*_{∞}" anchor="end" />
    <SvgTex :x="396" :y="270" t="*t*" />
    <SvgTex :x="38" :y="266" t="O" />

    <template v-if="!multi">
      <line x1="55" y1="250" x2="148" y2="25" class="aux" style="stroke: var(--c-acc); stroke-width: 1.8" />
      <SvgTex :x="158" :y="42" t="*v* = *gt*" color="var(--c-acc)" :size="16" />
      <text x="158" y="64" style="font-size: 14px; fill: var(--c-acc)">（抵抗力がないとき）</text>
    </template>
    <path class="curve" :d="up" style="stroke: var(--c-vel)" />
    <template v-if="multi">
      <path class="curve" :d="down" style="stroke: var(--c-vel)" />
      <SvgTex :x="104" :y="46" t="*v*_{0} > *v*_{∞}：減速" :size="15" />
      <SvgTex :x="150" :y="206" t="*v*_{0} < *v*_{∞}：加速" :size="15" />
    </template>
  </svg>
</template>
