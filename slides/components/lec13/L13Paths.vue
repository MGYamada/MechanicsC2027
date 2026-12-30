<!-- 第13回：固定した両端を結ぶ経路と、変分による位置と傾きの変化 -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

defineProps<{ mode: 'general' | 'two' | 'vary' | 'tangent' }>()
const X = (t: number) => 85 + 272 * t
const Y = (t: number, a: number) => 204 - 126 * t - a * Math.sin(Math.PI * t)
const curve = (a: number) => fnPath(t => Y(t, a), 0, 1, X, y => y)
const quadratic = fnPath(t => 248 - 178 * t ** 2, 0, 1, t => 54 + 303 * t, y => y)
const pick = 0.31
function tangent(a: number) {
  const x = X(pick)
  const y = Y(pick, a)
  const dy = 0.165 * (126 + Math.PI * a * Math.cos(Math.PI * pick))
  return 'M' + (x - 44.88) + ' ' + (y + dy) + ' L' + (x + 44.88) + ' ' + (y - dy)
}
</script>

<template>
  <svg viewBox="0 0 420 297" class="fig" role="img" aria-label="固定した両端を結ぶ経路と、変分による位置と傾きの変化">
    <VecArrow :x1="54" :y1="248" :x2="404" :y2="248" :w="1.7" :head="11" />
    <VecArrow :x1="54" :y1="248" :x2="54" :y2="12" :w="1.7" :head="11" />
    <SvgTex :x="402" :y="275" t="*t*" anchor="middle" />
    <template v-if="mode === 'two'">
      <path d="M54 70H357V248" class="aux" />
      <path d="M54 248L357 70" fill="none" stroke="var(--slidev-theme-primary)" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" />
      <path :d="quadratic" fill="none" stroke="var(--c-hl)" stroke-width="2.8" />
      <SvgTex :x="33" :y="25" t="*x*" anchor="middle" />
      <SvgTex :x="36" :y="76" t="*D*" anchor="middle" />
      <SvgTex :x="41" :y="272" t="0" anchor="middle" />
      <SvgTex :x="357" :y="275" t="*T*" anchor="middle" />
      <circle cx="54" cy="248" r="5" class="dot" />
      <circle cx="357" cy="70" r="5" class="dot" />
      <SvgTex :x="184" :y="137" t="*x*_{1}" anchor="middle" color="var(--slidev-theme-primary)" />
      <SvgTex :x="287" :y="178" t="*x*_{2}" anchor="middle" color="var(--c-hl)" />
    </template>
    <template v-else>
      <path d="M54 204H85V248M54 78H357V248" class="aux" />
      <SvgTex :x="32" :y="25" t="*q*" anchor="middle" />
      <SvgTex :x="44" :y="210" t="*q*_{1}" anchor="end" />
      <SvgTex :x="44" :y="84" t="*q*_{2}" anchor="end" />
      <SvgTex :x="85" :y="276" t="*t*_{1}" anchor="middle" />
      <SvgTex :x="357" :y="276" t="*t*_{2}" anchor="middle" />
      <path :d="curve(17)" stroke="var(--slidev-theme-primary)" stroke-width="3" fill="none" />
      <template v-if="mode === 'general'">
        <SvgTex :x="254" :y="152" t="*q*(*t*)" anchor="middle" color="var(--slidev-theme-primary)" />
        <SvgTex :x="205" :y="47" t="許される経路の一例" anchor="middle" color="var(--c-sub)" :size="17" />
      </template>
      <template v-else>
        <path :d="curve(80)" stroke="var(--c-hl)" stroke-width="2.6" fill="none" />
        <template v-if="mode === 'vary'">
          <path :d="curve(-46)" stroke="var(--c-aux)" stroke-width="2" fill="none" />
          <VecArrow :x1="221" :y1="123" :x2="221" :y2="63" color="var(--c-hl)" :w="1.9" :head="9" />
          <SvgTex :x="236" :y="95" t="*εη*(*t*)" color="var(--c-hl)" />
          <SvgTex :x="276" :y="128" t="*q*" color="var(--slidev-theme-primary)" />
          <SvgTex :x="204" :y="43" t="*q* + *εη*" anchor="middle" color="var(--c-hl)" />
          <SvgTex :x="234" :y="211" t="*q* − *εη*" anchor="middle" color="var(--c-sub)" />
        </template>
        <template v-else>
          <g v-for="a in [17,80]" :key="a">
            <path :d="tangent(a)" fill="none" stroke="var(--c-ink)" stroke-width="1.9" />
            <circle :cx="X(pick)" :cy="Y(pick,a)" r="4.8" class="dot" />
          </g>
          <path d="M169.32 248V99" class="aux" />
          <SvgTex :x="169" :y="272" t="*t*" anchor="middle" />
          <SvgTex :x="245" :y="43" t="変化後" color="var(--c-hl)" />
          <SvgTex :x="250" :y="153" t="もとの経路" color="var(--slidev-theme-primary)" />
        </template>
      </template>
      <circle cx="85" cy="204" r="5" class="dot" />
      <circle cx="357" cy="78" r="5" class="dot" />
    </template>
  </svg>
</template>
