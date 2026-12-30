<!-- 第7回：回転する単位ベクトルの差 -->
<script setup lang="ts">
import { arcPath } from '../../utils/plot'
defineProps<{ tangent?: boolean }>()
</script>

<template>
  <svg viewBox="0 0 420 300" class="fig" role="img" aria-label="回転する単位ベクトルの差">
    <circle cx="206" cy="157" r="116" fill="none" stroke="var(--c-aux)" stroke-width="1.6" />
    <path d="M43 157H378M206 26V283" class="aux" />
    <g :transform="tangent ? 'rotate(-90 206 157)' : undefined">
      <VecArrow :x1="206" :y1="157" :x2="322" :y2="157" :w="2.6" :head="11" />
      <VecArrow :x1="206" :y1="157" :x2="298.64" :y2="87.19" color="var(--c-vel)" :w="2.6" :head="11" />
      <VecArrow :x1="322" :y1="157" :x2="298.64" :y2="87.19" color="var(--c-hl)" :w="3" :head="10" />
      <path :d="arcPath(206,157,49,0,37)" stroke="var(--c-ink)" fill="none" stroke-width="1.5" />
    </g>
    <circle cx="206" cy="157" r="4" class="dot" />
    <template v-if="tangent">
      <SvgTex :x="222" :y="29" t="**e**_{θ}(*t*)" />
      <SvgTex :x="115" :y="61" t="**e**_{θ}(*t* + Δ*t*)" anchor="end" color="var(--c-vel)" />
      <SvgTex :x="153" :y="24" t="Δ**e**_{θ}" anchor="middle" color="var(--c-hl)" />
      <SvgTex :x="182" :y="94" t="Δ*θ*" anchor="middle" :size="16" />
      <VecArrow :x1="206" :y1="157" :x2="322" :y2="157" color="var(--slidev-theme-primary)" :w="2" :head="9" />
      <SvgTex :x="271" :y="183" t="**e**_{r}(*t*)" anchor="middle" color="var(--slidev-theme-primary)" />
    </template>
    <template v-else>
      <SvgTex :x="280" :y="181" t="**e**_{r}(*t*)" anchor="middle" />
      <SvgTex :x="304" :y="77" t="**e**_{r}(*t* + Δ*t*)" color="var(--c-vel)" />
      <SvgTex :x="331" :y="123" t="Δ**e**_{r}" color="var(--c-hl)" />
      <SvgTex :x="273" :y="138" t="Δ*θ*" anchor="middle" :size="16" />
      <VecArrow :x1="206" :y1="157" :x2="206" :y2="41" color="var(--slidev-theme-primary)" :w="2" :head="9" />
      <SvgTex :x="193" :y="91" t="**e**_{θ}(*t*)" anchor="end" color="var(--slidev-theme-primary)" />
    </template>
  </svg>
</template>
