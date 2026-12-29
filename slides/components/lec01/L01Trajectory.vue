<!--
  第1回：軌道・位置ベクトル・変位。
    mode="position"      位置ベクトルと軌道
    mode="displacement"  2つの時刻の位置ベクトルと変位
-->
<script setup lang="ts">
import type { Pt } from '../../utils/plot'
import { bez, bezPath } from '../../utils/plot'

withDefaults(defineProps<{ mode?: 'position' | 'displacement' }>(), { mode: 'position' })

const O: Pt = [50, 280]
const C: Pt[] = [[85, 235], [130, 80], [250, 50], [360, 160]]
const whole = bezPath(C, 0, 0.93)
const head = [bez(C, 0.9), bez(C, 1)]
const P = bez(C, 0.55)
const P1 = bez(C, 0.25)
const P2 = bez(C, 0.8)
const part = bezPath(C, 0.25, 0.8)
</script>

<template>
  <svg viewBox="0 0 400 310" class="fig">
    <VecArrow :x1="O[0]" :y1="O[1]" :x2="388" :y2="O[1]" :w="1.8" />
    <VecArrow :x1="O[0]" :y1="O[1]" :x2="O[0]" :y2="22" :w="1.8" />
    <SvgTex :x="380" :y="302" t="*x*" />
    <SvgTex :x="30" :y="30" t="*y*" />
    <SvgTex :x="30" :y="302" t="O" />
    <path class="curve" :d="whole" style="stroke: var(--c-aux)" />
    <VecArrow :x1="head[0][0]" :y1="head[0][1]" :x2="head[1][0]" :y2="head[1][1]" color="var(--c-aux)" />

    <template v-if="mode === 'position'">
      <text x="300" y="92" style="fill: var(--c-sub)">軌道</text>
      <VecArrow :x1="O[0]" :y1="O[1]" :x2="P[0]" :y2="P[1]" :w="2.8" />
      <circle :cx="P[0]" :cy="P[1]" r="5.5" class="dot" />
      <text :x="P[0]" :y="P[1] - 14" text-anchor="middle">質点</text>
      <SvgTex :x="142" :y="208" t="**r**(*t*)" :size="19" />
    </template>

    <template v-else>
      <path class="curve" :d="part" style="stroke: var(--c-hl); stroke-width: 4.5" />
      <text x="196" y="72" text-anchor="middle" style="fill: var(--c-hl)">道のり</text>
      <VecArrow :x1="O[0]" :y1="O[1]" :x2="P1[0]" :y2="P1[1]" />
      <VecArrow :x1="O[0]" :y1="O[1]" :x2="P2[0]" :y2="P2[1]" />
      <VecArrow :x1="P1[0]" :y1="P1[1]" :x2="P2[0]" :y2="P2[1]" color="var(--c-acc)" :w="2.8" />
      <circle :cx="P1[0]" :cy="P1[1]" r="5" class="dot" />
      <circle :cx="P2[0]" :cy="P2[1]" r="5" class="dot" />
      <SvgTex :x="100" :y="226" t="**r**(*t*)" />
      <SvgTex :x="188" :y="215" t="**r**(*t*+Δ*t*)" />
      <SvgTex :x="206" :y="150" t="Δ**r**" color="var(--c-acc)" :size="19" />
    </template>
  </svg>
</template>
