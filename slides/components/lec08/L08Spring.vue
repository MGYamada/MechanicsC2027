<!-- 第8回：ばねを放した後も動かない2台の台車の重心 -->
<script setup lang="ts">
import { springPath } from '../../utils/plot'
</script>

<template>
  <svg viewBox="0 0 420 284" class="fig" role="img" aria-label="ばねを放した後も動かない2台の台車の重心">
    <path d="M250 20V271" class="aux" />
    <g v-for="i in [0,1]" :key="i" :transform="'translate(0,' + i * 143 + ')'">
      <Ground :x1="10" :x2="410" :y="117" />
      <path :d="springPath(193-80*i,85,265+40*i,85,7,8,5)" fill="none" stroke="var(--c-sub)" stroke-width="2" />
      <rect :x="147-80*i" y="57" width="46" height="60" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="1.8" />
      <rect :x="265+40*i" y="57" width="50" height="60" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="1.8" />
      <SvgTex :x="170-80*i" :y="91" t="*m*" anchor="middle" />
      <SvgTex :x="290+40*i" :y="91" t="2*m*" anchor="middle" />
      <circle cx="250" cy="44" r="5" fill="var(--c-hl)" />
      <SvgTex :x="235" :y="48" t="G" anchor="middle" color="var(--slidev-theme-primary)" />
    </g>
    <VecArrow :x1="90" :y1="185" :x2="12" :y2="185" color="var(--c-vel)" :w="3" :head="11" />
    <VecArrow :x1="330" :y1="185" :x2="369" :y2="185" color="var(--c-vel)" :w="3" :head="11" />
    <SvgTex :x="53" :y="170" t="**v**_{1}" anchor="middle" color="var(--c-vel)" />
    <SvgTex :x="351" :y="170" t="**v**_{2}" anchor="middle" color="var(--c-vel)" />
    <SvgTex :x="18" :y="46" t="放す前" color="var(--c-sub)" :size="16" />
  </svg>
</template>
