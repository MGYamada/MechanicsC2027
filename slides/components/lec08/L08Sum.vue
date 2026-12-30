<!-- 第8回：2つの運動量のベクトル和 -->
<template>
  <svg viewBox="0 0 420 277" class="fig" role="img" aria-label="2つの運動量のベクトル和">
    <path d="M143 57L361 57L270 220" class="aux" />
    <VecArrow :x1="52" :y1="220" :x2="270" :y2="220" color="var(--c-vel)" :w="3" :head="11" />
    <VecArrow :x1="52" :y1="220" :x2="143" :y2="57" color="var(--c-vel)" :w="3" :head="11" />
    <VecArrow :x1="52" :y1="220" :x2="361" :y2="57" color="var(--slidev-theme-primary)" :w="3.2" :head="11" />
    <SvgTex :x="163" :y="251" t="**p**_{1}" anchor="middle" color="var(--c-vel)" />
    <SvgTex :x="79" :y="119" t="**p**_{2}" anchor="middle" color="var(--c-vel)" />
    <SvgTex :x="246" :y="151" t="**P**" anchor="middle" color="var(--slidev-theme-primary)" />
    <circle cx="52" cy="220" r="4" class="dot" />
  </svg>
</template>
