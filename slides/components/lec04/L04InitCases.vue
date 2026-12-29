<!-- 第4回：2つの代表的な初期条件（静かに放す／平衡点で初速度を与える） -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const P = 165
const w = (2 * Math.PI) / P
const a = fnPath(s => Math.cos(w * s), 0, 330, s => 50 + s, v => 85 - 40 * v, 160)
const b = fnPath(s => Math.sin(w * s), 0, 330, s => 50 + s, v => 235 - 36 * v, 160)
</script>

<template>
  <svg viewBox="0 0 420 290" class="fig">
    <SvgTex :x="10" :y="22" t="(a) 引いて、静かに放す（*v*_{0} = 0）" :size="14" />
    <VecArrow :x1="50" :y1="85" :x2="404" :y2="85" :w="1.6" :head="10" />
    <VecArrow :x1="50" :y1="135" :x2="50" :y2="32" :w="1.6" :head="10" />
    <SvgTex :x="43" :y="50" t="*x*_{0}" anchor="end" :size="16" />
    <SvgTex :x="398" :y="104" t="*t*" :size="16" />
    <path class="curve" :d="a" />
    <circle cx="50" cy="45" r="4.5" class="dot" />

    <SvgTex :x="10" :y="166" t="(b) 平衡点で、初速度を与える（*x*_{0} = 0）" :size="14" />
    <VecArrow :x1="50" :y1="235" :x2="404" :y2="235" :w="1.6" :head="10" />
    <VecArrow :x1="50" :y1="281" :x2="50" :y2="178" :w="1.6" :head="10" />
    <path class="aux" d="M50 235 L84 188.4" style="stroke: var(--c-vel); stroke-width: 1.8" />
    <SvgTex :x="90" :y="194" t="傾き *v*_{0}" :size="14" color="var(--c-vel)" />
    <SvgTex :x="398" :y="254" t="*t*" :size="16" />
    <path class="curve" :d="b" />
    <circle cx="50" cy="235" r="4.5" class="dot" />
  </svg>
</template>
