<!-- 第12回：コリオリ力の向きと、回転台から見た球の軌跡 -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

defineProps<{ mode: 'sign' | 'path' | 'work' | 'quiz' }>()
// t は台の回転角、長さの単位は u / Ω。
const path = fnPath(t => t * Math.sin(t), 0, 1.37, t => 128 + 150 * t * Math.cos(t), y => 63 + 150 * y)
</script>

<template>
  <svg viewBox="0 0 420 309" class="fig" role="img" aria-label="コリオリ力の向きと、回転台から見た球の軌跡">
    <template v-if="mode === 'path'">
      <VecArrow :x1="128" :y1="63" :x2="392" :y2="63" color="var(--c-aux)" :w="1.6" :head="11" />
      <VecArrow :x1="128" :y1="265" :x2="128" :y2="14" color="var(--c-aux)" :w="1.6" :head="11" />
      <SvgTex :x="384" :y="92" t="*x*, *x*^{′}" anchor="middle" color="var(--c-sub)" />
      <SvgTex :x="88" :y="26" t="*y*, *y*^{′}" anchor="middle" color="var(--c-sub)" />
      <path d="M128 63H333.5" fill="none" stroke="var(--c-vel)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" />
      <SvgTex :x="274" :y="39" t="地上" anchor="middle" color="var(--c-vel)" />
      <path :d="path" stroke="var(--slidev-theme-primary)" stroke-width="3" fill="none" />
      <g v-for="i in [1,2,3,4]" :key="i">
        <circle :cx="128+150*1.37*i/4" cy="63" r="4.6" fill="var(--c-vel)" />
        <circle :cx="128+150*1.37*i/4*Math.cos(1.37*i/4)" :cy="63+150*1.37*i/4*Math.sin(1.37*i/4)" r="4.6" fill="var(--slidev-theme-primary)" />
      </g>
      <circle cx="128" cy="63" r="5" class="dot" />
      <SvgTex :x="110" :y="88" t="O" anchor="middle" />
      <SvgTex :x="228" :y="219" t="回転台" color="var(--slidev-theme-primary)" />
      <SvgTex :x="230" :y="302" t="点は等時間間隔の位置" anchor="middle" color="var(--c-sub)" :size="16" />
    </template>
    <template v-else>
      <circle cx="161" cy="154" r="138" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.6" />
      <circle cx="161" cy="154" r="10" fill="white" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="161" cy="154" r="3" class="dot" />
      <RotationArrow :x="161" :y="154" :r="88" :from="58" :to="208" />
      <SvgTex :x="105" :y="123" t="**Ω**" anchor="middle" color="var(--c-vel)" />
      <template v-if="mode === 'sign'">
        <VecArrow :x1="249" :y1="154" :x2="367" :y2="154" color="var(--c-vel)" :w="3.1" :head="11" />
        <VecArrow :x1="249" :y1="154" :x2="249" :y2="47" color="var(--c-hl)" :w="2.9" :head="11" />
        <VecArrow :x1="249" :y1="154" :x2="249" :y2="261" color="var(--c-force)" :w="3.2" :head="11" />
        <SvgTex :x="337" :y="142" t="**v**^{′}" color="var(--c-vel)" />
        <SvgTex :x="268" :y="53" t="**Ω** × **v**^{′}" color="var(--c-hl)" />
        <SvgTex :x="269" :y="269" t="コリオリ力" color="var(--c-force)" />
      </template>
      <template v-else-if="mode === 'work'">
        <VecArrow :x1="249" :y1="154" :x2="329" :y2="94" color="var(--c-vel)" :w="3.3" :head="11" />
        <VecArrow :x1="249" :y1="154" :x2="324" :y2="254" color="var(--c-force)" :w="3.3" :head="11" />
        <path d="M261 145L270 157L258 166" fill="none" stroke="var(--c-aux)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
        <SvgTex :x="344" :y="94" t="**v**^{′}" color="var(--c-vel)" />
        <SvgTex :x="338" :y="281" t="コリオリ力" anchor="middle" color="var(--c-force)" />
      </template>
      <template v-else>
        <VecArrow :x1="249" :y1="160" :x2="344" :y2="160" color="var(--c-vel)" :w="3.2" :head="11" />
        <VecArrow :x1="249" :y1="154" :x2="249" :y2="246" color="var(--c-force)" :w="3.2" :head="11" />
        <VecArrow :x1="249" :y1="148" :x2="388" :y2="148" color="var(--c-hl)" :w="2.6" :head="11" />
        <SvgTex :x="364" :y="136" t="遠心力" anchor="middle" color="var(--c-hl)" />
        <SvgTex :x="324" :y="190" t="**v**^{′}" anchor="middle" color="var(--c-vel)" />
        <SvgTex :x="281" :y="260" t="コリオリ力" color="var(--c-force)" />
      </template>
      <circle cx="249" cy="154" r="6" class="dot" />
    </template>
  </svg>
</template>
