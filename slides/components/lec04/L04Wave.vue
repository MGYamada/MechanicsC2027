<!-- 第4回：単振動の x–t グラフと周期 T（振れ幅が違っても周期は同じ） -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const P = 150
const X = (s: number) => 45 + s
const f = (s: number) => Math.cos((2 * Math.PI * s) / P)
const big = fnPath(f, 0, 340, X, v => 140 - 80 * v, 200)
const small = fnPath(f, 0, 340, X, v => 140 - 40 * v, 200)
</script>

<template>
  <svg viewBox="0 0 410 262" class="fig">
    <path class="aux" d="M195 30 L195 140 M345 30 L345 140" />
    <VecArrow :x1="45" :y1="140" :x2="402" :y2="140" :w="1.8" />
    <VecArrow :x1="45" :y1="232" :x2="45" :y2="12" :w="1.8" />
    <SvgTex :x="24" :y="22" t="*x*" />
    <SvgTex :x="396" :y="160" t="*t*" />
    <SvgTex :x="28" :y="146" t="O" />
    <path class="curve" :d="small" style="stroke: var(--c-hl)" />
    <path class="curve" :d="big" />

    <VecArrow :x1="270" :y1="36" :x2="195" :y2="36" :w="1.4" :head="9" color="var(--c-sub)" />
    <VecArrow :x1="270" :y1="36" :x2="345" :y2="36" :w="1.4" :head="9" color="var(--c-sub)" />
    <SvgTex :x="270" :y="27" t="*T*" anchor="middle" />
    <text x="220" y="256" text-anchor="middle" style="font-size: 14px; fill: var(--c-sub)">振れ幅が違っても、周期は同じ</text>
  </svg>
</template>
