<!-- 第13回：一様な重力のもとで水平運動量が一定の放物運動 -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'
const X = (t: number) => 30 + 67 * t
const Y = (t: number) => 95 + 31 * (t-2) ** 2
const path = fnPath(Y, 0, 4, X, y => y)
</script>

<template>
  <svg viewBox="0 0 420 337" class="fig" role="img" aria-label="一様な重力のもとで水平運動量が一定の放物運動">
    <path :d="path" class="aux" />
    <g v-for="t in [0,1,2,3,4]" :key="t" :transform="'translate('+X(t)+' '+Y(t)+')'">
      <VecArrow :x1="0" :y1="0" :x2="52" :y2="0" color="var(--c-vel)" :w="2.7" :head="10" />
      <VecArrow v-if="t !== 2" :x1="0" :y1="0" :x2="0" :y2="48.12*(t-2)" color="var(--c-vel)" :w="2.3" :head="9" />
      <circle cx="0" cy="0" r="5" class="dot" />
    </g>
    <SvgTex :x="194" :y="78" t="*p*_{x}" anchor="middle" color="var(--c-vel)" />
    <SvgTex :x="54" :y="139" t="*p*_{y}" anchor="middle" color="var(--c-vel)" />
    <VecArrow :x1="352" :y1="44" :x2="352" :y2="124" color="var(--c-force)" :w="3.1" :head="11" />
    <SvgTex :x="366" :y="91" t="*mg*" color="var(--c-force)" />
    <SvgTex :x="165" :y="282" t="等時間間隔での運動量の成分" anchor="middle" color="var(--c-sub)" :size="17" />
  </svg>
</template>
