<!-- 第12回：回転座標系の基底と、基底の回転による時間変化 -->
<script setup lang="ts">
import { arcPath } from '../../utils/plot'
defineProps<{ mode: 'axes' | 'change' | 'fixed' }>()
</script>

<template>
  <svg viewBox="0 0 420 306" class="fig" role="img" aria-label="回転座標系の基底と、基底の回転による時間変化">
    <template v-if="mode === 'fixed'">
      <g v-for="i in [0,1]" :key="i" :transform="'translate(0 '+(79+145*i)+')'">
        <circle cx="90" cy="0" r="60" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.5" />
        <RotationArrow :x="90" :y="0" :r="44" :from="32" :to="168" />
        <VecArrow :x1="90" :y1="0" :x2="138" :y2="0" :w="2.8" :head="11" />
        <circle cx="90" cy="0" r="4" class="dot" />
        <SvgTex :x="115" :y="23" t="**B**" anchor="middle" />
        <VecArrow :x1="138" :y1="0" :x2="138" :y2="i ? 55 : -55" :w="2.9" color="var(--c-vel)" />
        <template v-if="i === 0">
          <SvgTex :x="184" :y="-11" t="回転台に固定" color="var(--slidev-theme-primary)" />
          <SvgTex :x="184" :y="18" t="地上から見ると上向きに変化" color="var(--c-sub)" :size="17" />
        </template>
        <template v-else>
          <SvgTex :x="184" :y="-11" t="地上に固定" color="var(--slidev-theme-primary)" />
          <SvgTex :x="184" :y="18" t="台から見ると下向きに変化" color="var(--c-sub)" :size="17" />
        </template>
      </g>
    </template>
    <template v-else>
      <VecArrow :x1="191" :y1="240" :x2="391" :y2="240" color="var(--c-aux)" :w="1.7" :head="11" />
      <VecArrow :x1="191" :y1="240" :x2="191" :y2="24" color="var(--c-aux)" :w="1.7" :head="11" />
      <circle cx="191" cy="240" r="4" class="dot" />
      <SvgTex :x="172" :y="264" t="O" anchor="middle" />
      <SvgTex :x="389" :y="267" t="*x*" anchor="middle" color="var(--c-sub)" />
      <SvgTex :x="209" :y="29" t="*y*" anchor="middle" color="var(--c-sub)" />
      <path d="M250 240A59 59 0 0 0 238.2 204.6" fill="none" stroke="var(--c-ink)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" />
      <SvgTex :x="266" :y="222" t="*θ*" anchor="middle" />
      <template v-if="mode === 'axes'">
        <VecArrow :x1="191" :y1="240" :x2="363" :y2="111" color="var(--slidev-theme-primary)" :w="2.1" :head="11" />
        <VecArrow :x1="191" :y1="240" :x2="62" :y2="68" color="var(--slidev-theme-primary)" :w="2.1" :head="11" />
        <SvgTex :x="381" :y="107" t="*x*^{′}" anchor="middle" color="var(--slidev-theme-primary)" />
        <SvgTex :x="50" :y="54" t="*y*^{′}" anchor="middle" color="var(--slidev-theme-primary)" />
        <VecArrow :x1="191" :y1="240" :x2="279" :y2="174" color="var(--slidev-theme-primary)" :w="4" :head="11" />
        <VecArrow :x1="191" :y1="240" :x2="125" :y2="152" color="var(--slidev-theme-primary)" :w="4" :head="11" />
        <SvgTex :x="252" :y="164" t="**e**^{′}_{x}" anchor="middle" color="var(--slidev-theme-primary)" />
        <SvgTex :x="93" :y="168" t="**e**^{′}_{y}" anchor="middle" color="var(--slidev-theme-primary)" />
      </template>
      <template v-else>
        <path :d="arcPath(191,240,145,0,169)" class="aux" />
        <VecArrow :x1="191" :y1="240" :x2="307" :y2="153" color="var(--slidev-theme-primary)" :w="3.2" :head="11" />
        <VecArrow :x1="191" :y1="240" :x2="104" :y2="124" color="var(--slidev-theme-primary)" :w="3.2" :head="11" />
        <VecArrow :x1="307" :y1="153" :x2="247" :y2="73" color="var(--c-vel)" :w="2.7" :head="11" />
        <VecArrow :x1="104" :y1="124" :x2="24" :y2="184" color="var(--c-vel)" :w="2.7" :head="11" />
        <SvgTex :x="348" :y="163" t="**e**^{′}_{x}" anchor="middle" color="var(--slidev-theme-primary)" />
        <SvgTex :x="93" :y="105" t="**e**^{′}_{y}" anchor="middle" color="var(--slidev-theme-primary)" />
        <SvgTex :x="296" :y="93" t="Ω**e**^{′}_{y}" color="var(--c-vel)" />
        <SvgTex :x="9" :y="231" t="−Ω**e**^{′}_{x}" color="var(--c-vel)" />
      </template>
    </template>
  </svg>
</template>
