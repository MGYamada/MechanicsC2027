<!-- 第4回：振幅 A、角振動数 ω0、初期位相 ϕ と x–t グラフの関係 -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const P = 170
const S0 = 34 // 最初に変位が最大になる時刻（−φ/ω0）
const f = (s: number) => Math.cos((2 * Math.PI * (s - S0)) / P)
const curve = fnPath(f, 0, 340, s => 45 + s, v => 140 - 80 * v, 200)
const y0 = 140 - 80 * f(0)
const xa = 45 + S0
const xb = xa + P
</script>

<template>
  <svg viewBox="0 0 410 256" class="fig">
    <path class="aux" :d="`M45 60 L392 60 M45 220 L392 220 M${xa} 34 L${xa} 140 M${xb} 34 L${xb} 60`" />
    <VecArrow :x1="45" :y1="140" :x2="402" :y2="140" :w="1.8" />
    <VecArrow :x1="45" :y1="246" :x2="45" :y2="12" :w="1.8" />
    <SvgTex :x="24" :y="22" t="*x*" />
    <SvgTex :x="396" :y="160" t="*t*" />
    <SvgTex :x="28" :y="146" t="O" />
    <SvgTex :x="38" :y="65" t="*A*" anchor="end" />
    <SvgTex :x="38" :y="225" t="−*A*" anchor="end" />
    <path class="curve" :d="curve" />
    <circle cx="45" :cy="y0" r="4.5" class="dot" />

    <VecArrow :x1="(xa + xb) / 2" :y1="40" :x2="xa" :y2="40" :w="1.4" :head="9" color="var(--c-sub)" />
    <VecArrow :x1="(xa + xb) / 2" :y1="40" :x2="xb" :y2="40" :w="1.4" :head="9" color="var(--c-sub)" />
    <SvgTex :x="(xa + xb) / 2" :y="31" t="周期 2*π*/*ω*_{0}" anchor="middle" :size="15" />
    <SvgTex :x="xa" :y="161" t="−*ϕ*/*ω*_{0}" anchor="middle" :size="15" color="var(--c-hl)" />
  </svg>
</template>
