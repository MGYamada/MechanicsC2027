<!--
  第5回：谷が1つの位置エネルギーのグラフと、力学的エネルギー E の水平線。
    step=1  高さの差が運動エネルギー K = E − U(x)
    step=2  運動できる範囲と折り返し点
    step=3  折り返し点での力と、谷の底での速さ
-->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'
import { ballOn, dWell, well, wellTurn } from '../../utils/pot'

withDefaults(defineProps<{ step?: 1 | 2 | 3 }>(), { step: 1 })

const SX = 103
const SY = 105
const X = (u: number) => 55 + (u - 0.3) * SX
const Y = (w: number) => 250 - (w + 0.35) * SY
const E = 0.55
const curve = fnPath(well, 0.36, 3.6, X, Y, 200)
const [uL, uR] = wellTurn(E)
const yE = Y(E)
const xL = X(uL)
const xR = X(uR)
const xk = X(1.25)
const yk = Y(well(1.25))
const ball = (u: number) => ballOn(X(u), Y(well(u)), dWell(u), SX, SY, 8)
const bL = ball(uL)
const bR = ball(uR)
const b0 = ball(1)
</script>

<template>
  <svg viewBox="0 0 410 284" class="fig">
    <template v-if="step === 2">
      <rect x="55" y="20" :width="xL - 55" height="230" fill="#e9ecef" />
      <rect :x="xR" y="20" :width="396 - xR" height="230" fill="#e9ecef" />
      <SvgTex :x="(xR + 396) / 2" :y="44" t="入れない（*U* > *E*）" anchor="middle" :size="14" color="var(--c-sub)" />
    </template>
    <path v-if="step >= 2" class="aux" :d="`M${xL} ${yE} L${xL} 250 M${xR} ${yE} L${xR} 250`" />

    <VecArrow :x1="55" :y1="250" :x2="402" :y2="250" :w="1.8" />
    <VecArrow :x1="55" :y1="250" :x2="55" :y2="12" :w="1.8" />
    <SvgTex :x="34" :y="24" t="*U*" />
    <SvgTex :x="396" :y="270" t="*x*" />
    <SvgTex :x="38" :y="266" t="O" />
    <line x1="55" :y1="yE" x2="396" :y2="yE" style="stroke: var(--c-hl)" stroke-width="2.2" />
    <SvgTex :x="49" :y="yE + 6" t="*E*" anchor="end" color="var(--c-hl)" />
    <path class="curve" :d="curve" />

    <template v-if="step === 1">
      <path class="aux" :d="`M${xk} ${yk} L${xk} 250`" style="stroke-dasharray: none; stroke: var(--c-ink); stroke-width: 2.2" />
      <line :x1="xk" :y1="yk" :x2="xk" :y2="yE" style="stroke: var(--c-vel)" stroke-width="3.2" />
      <circle :cx="xk" :cy="yk" r="4.5" class="dot" />
      <SvgTex :x="xk - 9" :y="(yk + yE) / 2 + 6" t="*K*" anchor="end" color="var(--c-vel)" />
      <SvgTex :x="xk - 9" :y="(yk + 250) / 2 + 6" t="*U*" anchor="end" />
      <SvgTex :x="xk" :y="270" t="*x*" anchor="middle" />
    </template>

    <template v-else-if="step === 2">
      <line :x1="xL" y1="250" :x2="xR" y2="250" style="stroke: var(--c-vel)" stroke-width="5" />
      <circle :cx="xL" :cy="yE" r="4.5" class="dot" />
      <circle :cx="xR" :cy="yE" r="4.5" class="dot" />
      <SvgTex :x="xL" :y="271" t="*x*_{1}" anchor="middle" />
      <SvgTex :x="xR" :y="271" t="*x*_{2}" anchor="middle" />
      <text :x="(xL + xR) / 2" y="270" text-anchor="middle" style="font-size: 14px; fill: var(--c-vel)">運動できる範囲</text>
      <text :x="xR + 10" :y="yE + 20" style="font-size: 14px">折り返し点</text>
    </template>

    <template v-else>
      <SvgTex :x="xL" :y="271" t="*x*_{1}" anchor="middle" />
      <SvgTex :x="xR" :y="271" t="*x*_{2}" anchor="middle" />
      <circle :cx="bL[0]" :cy="bL[1]" r="8" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
      <VecArrow :x1="bL[0] + 9" :y1="bL[1]" :x2="bL[0] + 63" :y2="bL[1]" color="var(--c-force)" :w="3" :head="11" />
      <SvgTex :x="bL[0] + 14" :y="bL[1] - 12" t="*v* = 0" :size="15" />
      <circle :cx="bR[0]" :cy="bR[1]" r="8" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
      <VecArrow :x1="bR[0] - 9" :y1="bR[1]" :x2="bR[0] - 35" :y2="bR[1]" color="var(--c-force)" :w="3" :head="10" />
      <SvgTex :x="bR[0] + 6" :y="bR[1] - 14" t="*v* = 0" anchor="end" :size="15" />
      <circle :cx="b0[0]" :cy="b0[1]" r="8" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
      <VecArrow :x1="b0[0] - 26" :y1="b0[1] - 20" :x2="b0[0] + 34" :y2="b0[1] - 20" color="var(--c-vel)" :w="3" />
      <text :x="b0[0] + 4" :y="b0[1] - 30" text-anchor="middle" style="font-size: 14px; fill: var(--c-vel)">速さ最大</text>
    </template>
  </svg>
</template>
