<!-- 第7回：万有引力の有効ポテンシャルとエネルギーの交点 -->
<script setup lang="ts">
import { computed } from 'vue'
import { fnPath } from '../../utils/plot'

const p = defineProps<{ mode: 'parts' | 'gap' | 'bound' | 'min' | 'free' }>()
// 横軸は r_c、縦軸は |E_min| を単位とする。交点は 1/u² - 2/u = E の根。
const X = (u: number) => 55 + 97 * u
const Y = (z: number) => p.mode === 'parts' ? 138 - z * 49 : 122 - z * 141
const well = (u: number) => 1 / u ** 2 - 2 / u
const curve = computed(() => fnPath(well, p.mode === 'parts' ? 0.36 : 0.435, 3.52, X, Y, 240))
const level = -0.75
const near = X(1 / (1 + Math.sqrt(1 + level)))
const far = X(1 / (1 - Math.sqrt(1 + level)))
</script>

<template>
  <svg viewBox="0 0 420 322" class="fig" role="img" aria-label="万有引力の有効ポテンシャルとエネルギーの交点">
    <VecArrow :x1="35" :y1="Y(0)" :x2="407" :y2="Y(0)" :w="1.7" :head="10" />
    <VecArrow :x1="55" :y1="300" :x2="55" :y2="12" :w="1.7" :head="10" />
    <SvgTex :x="30" :y="26" t="*U*" anchor="middle" />
    <SvgTex :x="405" :y="Y(0)+23" t="*r*" anchor="middle" />
    <SvgTex :x="27" :y="Y(0)+6" t="0" anchor="middle" />
    <template v-if="mode === 'parts'">
      <path :d="fnPath(x => 1/x**2, 0.65, 3.52, X, Y)" fill="none" stroke="var(--c-vel)" stroke-width="2.5" />
      <path :d="fnPath(x => -2/x, 0.59, 3.52, X, Y)" fill="none" stroke="var(--c-force)" stroke-width="2.5" />
      <SvgTex :x="165" :y="64" t="*L*^{2}/(2*mr*^{2})" color="var(--c-vel)" />
      <SvgTex :x="185" :y="252" t="*U* = −*GMm*/*r*" color="var(--c-force)" />
      <SvgTex :x="282" :y="209" t="*U*_{\rm eff}" />
      <path d="M297 191L317 169" fill="none" stroke="var(--c-aux)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" />
    </template>
    <template v-else-if="mode === 'min'">
      <path d="M55 263H382M152 122V263" class="aux" />
      <path d="M113 263H191" fill="none" stroke="var(--c-hl)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" />
      <SvgTex :x="49" :y="269" t="*E*_{\rm min}" anchor="end" />
      <SvgTex :x="152" :y="109" t="*r*_{c}" anchor="middle" />
      <circle cx="152" cy="263" r="5" fill="var(--c-hl)" />
      <SvgTex :x="255" :y="246" t="*U*_{\rm eff}" />
    </template>
    <template v-else-if="mode === 'free'">
      <g v-for="en in [0, 0.35]" :key="en">
        <VecArrow :x1="X(1/(1+Math.sqrt(1+en)))" :y1="Y(en)" :x2="390" :y2="Y(en)" :color="en ? 'var(--c-vel)' : 'var(--c-hl)'" :w="3" />
        <circle :cx="X(1/(1+Math.sqrt(1+en)))" :cy="Y(en)" r="4.5" class="dot" />
      </g>
      <SvgTex :x="260" :y="57" t="*E* > 0" anchor="middle" color="var(--c-vel)" />
      <SvgTex :x="260" :y="110" t="*E* = 0" anchor="middle" />
      <SvgTex :x="267" :y="243" t="*U*_{\rm eff}" />
    </template>
    <template v-else>
      <rect :x="near" y="122" :width="far-near" :height="Y(level)-122" fill="var(--c-box-bg)" />
      <path :d="'M55 '+Y(level)+'H394'" class="aux" />
      <path :d="'M'+near+' 122V'+Y(level)+'H'+far+'V122'" class="aux" />
      <line :x1="near" :y1="Y(level)" :x2="far" :y2="Y(level)" stroke="var(--c-vel)" stroke-width="3" />
      <SvgTex :x="397" :y="234" t="*E*" color="var(--c-vel)" />
      <SvgTex :x="near" :y="110" t="*r*_{1}" anchor="middle" />
      <SvgTex :x="far" :y="110" t="*r*_{2}" anchor="middle" />
      <circle v-for="x in [near,far]" :key="x" :cx="x" :cy="Y(level)" r="5" fill="var(--c-vel)" />
      <template v-if="mode === 'gap'">
        <VecArrow :x1="152" :y1="229" :x2="152" :y2="261" color="var(--c-hl)" :w="2.7" :head="9" />
        <path d="M160 248L220 279H242" fill="none" stroke="var(--c-aux)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
        <SvgTex :x="250" :y="286" t="*E* − *U*_{\rm eff}" />
      </template>
      <template v-else>
        <SvgTex :x="183" :y="182" t="動ける範囲" anchor="middle" color="var(--slidev-theme-primary)" :size="16" />
        <SvgTex :x="98" :y="258" t="近点" anchor="middle" :size="16" />
        <SvgTex :x="260" :y="258" t="遠点" anchor="middle" :size="16" />
      </template>
    </template>
    <path :d="curve" class="curve" />
  </svg>
</template>
