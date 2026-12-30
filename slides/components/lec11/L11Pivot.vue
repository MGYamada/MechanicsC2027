<!-- 第11回：固定点 O を中心に回る剛体の重心速度 -->
<script setup lang="ts">
import { arcPath } from '../../utils/plot'
</script>

<template>
  <svg viewBox="0 0 420 300" class="fig" role="img" aria-label="固定点 O を中心に回る剛体の重心速度">
    <ellipse cx="214" cy="129" rx="165" ry="79" transform="rotate(-36.87 214 129)" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.5" />
    <path :d="arcPath(94,219,150,-18,87)" class="aux" />
    <path d="M94 219L214 129" class="curve" />
    <circle cx="94" cy="219" r="8" fill="white" stroke="var(--c-ink)" stroke-width="2" />
    <circle cx="94" cy="219" r="3" class="dot" />
    <SvgTex :x="76" :y="247" t="O" anchor="middle" />
    <SvgTex :x="176" :y="191" t="*d*" anchor="middle" />
    <VecArrow :x1="214" :y1="129" :x2="154" :y2="49" color="var(--c-vel)" :w="3" :head="11" />
    <SvgTex :x="140" :y="40" t="**v**_{\rm G}" anchor="end" color="var(--c-vel)" />
    <path d="M202 138L193 126L205 117" fill="none" stroke="var(--c-aux)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" />
    <circle cx="214" cy="129" r="6" fill="var(--c-hl)" />
    <SvgTex :x="244" :y="131" t="G" anchor="middle" />
    <RotationArrow :x="94" :y="219" :r="60" :from="0" :to="85" />
    <SvgTex :x="133" :y="143" t="*ω*" anchor="middle" color="var(--c-vel)" />
  </svg>
</template>
