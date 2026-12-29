<!--
  第3回：抵抗力だけを受ける運動。
    mode="v"  速度の指数関数的な減衰
    mode="x"  位置（進む距離は有限）
-->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const props = withDefaults(defineProps<{ mode?: 'v' | 'x' }>(), { mode: 'v' })

const isV = props.mode === 'v'
const X = (t: number) => 55 + t * 62
const Y = (u: number) => 250 - u * (isV ? 200 : 190)
const f = isV ? (t: number) => Math.exp(-t) : (t: number) => 1 - Math.exp(-t)
const curve = fnPath(f, 0, 5.3, X, Y)
</script>

<template>
  <svg viewBox="0 0 410 290" class="fig">
    <path v-if="!isV" class="aux" d="M55 60 L394 60" />
    <VecArrow :x1="55" :y1="250" :x2="402" :y2="250" :w="1.8" />
    <VecArrow :x1="55" :y1="250" :x2="55" :y2="16" :w="1.8" />
    <SvgTex :x="34" :y="26" :t="isV ? '*v*' : '*x*'" />
    <SvgTex :x="396" :y="270" t="*t*" />
    <SvgTex :x="38" :y="266" t="O" />
    <path class="curve" :d="curve" :style="{ stroke: isV ? 'var(--c-vel)' : 'var(--c-ink)' }" />

    <template v-if="isV">
      <SvgTex :x="48" :y="55" t="*v*_{0}" anchor="end" />
      <text x="104" y="112" style="font-size: 14px; fill: var(--c-sub)">速いほど、強く減速する</text>
      <text x="392" y="226" text-anchor="end" style="font-size: 14px; fill: var(--c-sub)">ゆるやかに 0 に近づく</text>
    </template>
    <template v-else>
      <SvgTex :x="392" :y="50" t="*mv*_{0} / *b*" anchor="end" />
      <text x="392" y="84" text-anchor="end" style="font-size: 14px; fill: var(--c-sub)">この位置に近づく</text>
    </template>
  </svg>
</template>
