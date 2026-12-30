<!-- 第13回：経路を変化させたときの作用の傾きと停留条件 -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const p = defineProps<{ mode: 'slope' | 'min' }>()
const path = fnPath(t => t * t, -1, 1, t => 211 + 149 * t, y => 171 - 127 * y)
const varying = fnPath(t => 159 - 58*t - 42*t*t, -1, 1, t => 211 + 149 * t, y => y)
</script>

<template>
  <svg viewBox="0 0 420 283" class="fig" role="img" aria-label="経路を変化させたときの作用の傾きと停留条件">
    <VecArrow :x1="36" :y1="240" :x2="392" :y2="240" :w="1.8" :head="11" />
    <VecArrow :x1="211" :y1="249" :x2="211" :y2="13" :w="1.8" :head="11" />
    <SvgTex :x="387" :y="268" t="*ε*" anchor="middle" />
    <SvgTex :x="211" :y="269" t="0" anchor="middle" />
    <SvgTex :x="225" :y="28" t="*S*(*ε*)" />
    <template v-if="p.mode === 'slope'">
      <path :d="varying" fill="none" stroke="var(--slidev-theme-primary)" stroke-width="3" />
      <path d="M62 217L360 101" fill="none" stroke="var(--c-hl)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />
      <circle cx="211" cy="159" r="5" class="dot" />
      <SvgTex :x="318" :y="155" t="傾き *δS*" anchor="middle" color="var(--c-hl)" />
      <SvgTex :x="191" :y="145" t="*S*(0)" anchor="end" />
    </template>
    <template v-else>
      <path :d="path" fill="none" stroke="var(--slidev-theme-primary)" stroke-width="3" />
      <path d="M50 171H370" fill="none" stroke="var(--c-hl)" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round" />
      <circle cx="211" cy="171" r="5" class="dot" />
      <SvgTex :x="305" :y="203" t="傾き 0" anchor="middle" color="var(--c-hl)" />
      <SvgTex :x="196" :y="202" t="*S*(0)" anchor="end" />
    </template>
  </svg>
</template>
