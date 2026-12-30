<!-- 第10回：固定軸からの距離と回転する各点の速度、加速度 -->
<script setup lang="ts">
import { arcPath } from '../../utils/plot'
defineProps<{ mode: 'angle' | 'speed' | 'accel' }>()
</script>

<template>
  <svg viewBox="0 0 420 329" class="fig" role="img" aria-label="固定軸からの距離と回転する各点の速度、加速度">
    <circle cx="184" cy="179" r="130" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="1.8" />
    <path v-if="mode === 'speed'" :d="arcPath(184,179,65,0,180)" class="aux" />
    <template v-if="mode === 'angle'">
      <path d="M184 179H354" class="aux" />
      <path d="M184 179L262 75" class="curve" />
      <path :d="arcPath(184,179,45,0,53.13)" fill="none" stroke="var(--c-ink)" stroke-width="1.7" />
      <SvgTex :x="249" :y="158" t="*θ*" anchor="middle" />
      <circle cx="262" cy="75" r="6" class="dot" />
      <circle cx="223" cy="127" r="5" class="dot" />
      <RotationArrow :x="184" :y="179" :r="150" :from="0" :to="52" />
      <SvgTex :x="343" :y="109" t="*ω*" anchor="middle" color="var(--c-vel)" />
    </template>
    <template v-else-if="mode === 'speed'">
      <path d="M184 179H314" class="curve" />
      <VecArrow :x1="249" :y1="179" :x2="249" :y2="109" color="var(--c-vel)" :w="3" :head="11" />
      <VecArrow :x1="314" :y1="179" :x2="314" :y2="39" color="var(--c-vel)" :w="3" :head="11" />
      <circle cx="249" cy="179" r="5" class="dot" />
      <circle cx="314" cy="179" r="6" class="dot" />
      <SvgTex :x="249" :y="96" t="**v**_{1}" anchor="middle" color="var(--c-vel)" />
      <SvgTex :x="325" :y="52" t="**v**_{2}" color="var(--c-vel)" />
      <path d="M184 201V216M184 209H314M249 201V216M314 201V216" fill="none" stroke="var(--c-aux)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
      <SvgTex :x="216" :y="234" t="*s*" anchor="middle" />
      <SvgTex :x="282" :y="234" t="*s*" anchor="middle" />
      <RotationArrow :x="184" :y="179" :r="89" :from="110" :to="208" />
    </template>
    <template v-else>
      <path d="M314 179V94H215V179" class="aux" />
      <VecArrow :x1="314" :y1="179" :x2="215" :y2="179" color="var(--c-acc)" :w="2.3" :head="10" />
      <VecArrow :x1="314" :y1="179" :x2="314" :y2="94" color="var(--c-acc)" :w="2.3" :head="10" />
      <VecArrow :x1="314" :y1="179" :x2="215" :y2="94" color="var(--c-acc)" :w="3.4" :head="11" />
      <circle cx="314" cy="179" r="6" class="dot" />
      <SvgTex :x="265" :y="206" t="*s*_{i}*ω*^{2}" anchor="middle" color="var(--c-acc)" />
      <SvgTex :x="325" :y="139" t="*s*_{i}*α*" color="var(--c-acc)" />
      <SvgTex :x="211" :y="78" t="**a**_{i}" anchor="middle" color="var(--c-acc)" />
      <RotationArrow :x="184" :y="179" :r="92" :from="87" :to="210" />
    </template>
    <circle cx="184" cy="179" r="5" fill="var(--c-hl)" />
    <SvgTex :x="170" :y="200" t="O" anchor="middle" />
  </svg>
</template>
