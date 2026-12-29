<!--
  第4回：外力と定常振動の時間変化。
    指定なし  外力 F(t) と変位 x(t)。同じ周期で、変位は δ/Ω だけ遅れる
    res       共振のとき（Ω = ω0）の外力 F(t) と速度 v(t)。いつも同じ向き
-->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const props = defineProps<{ res?: boolean }>()

const P = 150
const w = (2 * Math.PI) / P
const X = (s: number) => 50 + s
const lag = props.res ? 0 : (P * 70) / 360
const top = fnPath(s => Math.sin(w * s), 0, 335, X, v => 80 - 42 * v, 200)
const bottom = fnPath(s => Math.sin(w * (s - lag)), 0, 335, X, v => 206 - 42 * v, 200)
const f1 = X(P / 4)
const f2 = X((5 * P) / 4)
const zeros = [1, 2, 3, 4].map(k => `M${X((k * P) / 2)} 30 L${X((k * P) / 2)} 252`).join(' ')
</script>

<template>
  <svg viewBox="0 0 410 276" class="fig">
    <path v-if="res" class="aux" :d="zeros" style="stroke-width: 1" />
    <path v-else class="aux" :d="`M${f1} 22 L${f1} 38 M${f2} 22 L${f2} 206 M${f2 + lag} 140 L${f2 + lag} 164`" />

    <VecArrow :x1="50" :y1="80" :x2="402" :y2="80" :w="1.6" :head="10" />
    <VecArrow :x1="50" :y1="132" :x2="50" :y2="12" :w="1.6" :head="10" />
    <SvgTex :x="30" :y="22" t="*F*" color="var(--c-hl)" />
    <SvgTex :x="43" :y="43" t="*F*_{0}" anchor="end" :size="15" />
    <path class="curve" :d="top" style="stroke: var(--c-hl)" />

    <VecArrow :x1="50" :y1="206" :x2="402" :y2="206" :w="1.6" :head="10" />
    <VecArrow :x1="50" :y1="258" :x2="50" :y2="142" :w="1.6" :head="10" />
    <SvgTex :x="30" :y="152" :t="res ? '*v*' : '*x*'" :color="res ? 'var(--c-vel)' : 'var(--c-ink)'" />
    <SvgTex v-if="!res" :x="43" :y="169" t="*A*" anchor="end" :size="15" />
    <SvgTex :x="396" :y="226" t="*t*" />
    <path class="curve" :d="bottom" :style="{ stroke: res ? 'var(--c-vel)' : 'var(--c-ink)' }" />

    <template v-if="res">
      <text x="225" y="272" text-anchor="middle" style="font-size: 14px; fill: var(--c-sub)">外力と速度は、いつも同じ向き</text>
    </template>
    <template v-else>
      <VecArrow :x1="(f1 + f2) / 2" :y1="28" :x2="f1" :y2="28" :w="1.4" :head="8" color="var(--c-sub)" />
      <VecArrow :x1="(f1 + f2) / 2" :y1="28" :x2="f2" :y2="28" :w="1.4" :head="8" color="var(--c-sub)" />
      <SvgTex :x="(f1 + f2) / 2" :y="19" t="2*π*/*Ω*" anchor="middle" :size="15" />
      <VecArrow :x1="f2" :y1="148" :x2="f2 + lag" :y2="148" :w="1.6" :head="8" color="var(--c-acc)" />
      <SvgTex :x="f2 + lag + 8" :y="153" t="遅れ *δ*/*Ω*" :size="14" color="var(--c-acc)" />
    </template>
  </svg>
</template>
