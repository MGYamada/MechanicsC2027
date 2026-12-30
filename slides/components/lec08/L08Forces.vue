<!-- 第8回：3質点の内力と作用反作用の組 -->
<script setup lang="ts">
defineProps<{ mode: 'single' | 'pairs' }>()
</script>

<template>
  <svg viewBox="0 0 420 303" class="fig" role="img" aria-label="3質点の内力と作用反作用の組">
    <path d="M76 226L201 54L326 226Z" class="aux" />
    <VecArrow :x1="76" :y1="226" :x2="126" :y2="157.2" color="var(--c-force)" :w="3.3" :head="11" />
    <VecArrow :x1="76" :y1="226" :x2="157" :y2="226" color="var(--c-vel)" :w="3.3" :head="11" />
    <SvgTex :x="74" :y="179" t="**F**_{12}" anchor="middle" color="var(--c-force)" />
    <SvgTex :x="137" :y="253" t="**F**_{13}" anchor="middle" color="var(--c-vel)" />
    <template v-if="mode === 'single'">
      <VecArrow :x1="76" :y1="226" :x2="23" :y2="285" color="var(--c-hl)" :w="3.3" :head="11" />
      <SvgTex :x="51" :y="287" t="**F**_{1}^{\rm ext}" color="var(--c-hl)" />
    </template>
    <template v-else>
      <VecArrow :x1="201" :y1="54" :x2="151" :y2="122.8" color="var(--c-force)" :w="3.3" :head="11" />
      <VecArrow :x1="201" :y1="54" :x2="251" :y2="122.8" color="var(--c-hl)" :w="3.3" :head="11" />
      <VecArrow :x1="326" :y1="226" :x2="276" :y2="157.2" color="var(--c-hl)" :w="3.3" :head="11" />
      <VecArrow :x1="326" :y1="226" :x2="245" :y2="226" color="var(--c-vel)" :w="3.3" :head="11" />
      <SvgTex :x="133" :y="86" t="**F**_{21}" anchor="middle" color="var(--c-force)" />
      <SvgTex :x="269" :y="86" t="**F**_{23}" anchor="middle" color="var(--c-hl)" />
      <SvgTex :x="328" :y="168" t="**F**_{32}" anchor="middle" color="var(--c-hl)" />
      <SvgTex :x="270" :y="253" t="**F**_{31}" anchor="middle" color="var(--c-vel)" />
    </template>
    <circle cx="76" cy="226" r="8" class="dot" />
    <circle cx="201" cy="54" r="8" class="dot" />
    <circle cx="326" cy="226" r="8" class="dot" />
    <SvgTex :x="51" :y="231" t="*m*_{1}" anchor="middle" />
    <SvgTex :x="201" :y="32" t="*m*_{2}" anchor="middle" />
    <SvgTex :x="347" :y="231" t="*m*_{3}" />

  </svg>
</template>
