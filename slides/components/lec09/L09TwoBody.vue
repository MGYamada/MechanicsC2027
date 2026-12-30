<!-- 第9回：二体の相対位置、力、重心まわりの運動 -->
<script setup lang="ts">
import { springPath } from '../../utils/plot'
defineProps<{ mode: 'position' | 'split' | 'force' | 'spring' | 'orbit' }>()
</script>

<template>
  <svg viewBox="0 0 420 344" class="fig" role="img" aria-label="二体の相対位置、力、重心まわりの運動">
    <template v-if="mode === 'spring'">
      <Ground :x1="24" :x2="398" :y="179" />
      <path :d="springPath(95,158,325,158,10,12)" class="curve" />
      <rect x="53" y="137" width="42" height="42" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <rect x="325" y="137" width="42" height="42" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <SvgTex :x="74" :y="165" t="*m*_{2}" anchor="middle" />
      <SvgTex :x="346" :y="165" t="*m*_{1}" anchor="middle" />
      <VecArrow :x1="74" :y1="118" :x2="161" :y2="118" color="var(--c-force)" :w="3" :head="11" />
      <VecArrow :x1="346" :y1="118" :x2="259" :y2="118" color="var(--c-force)" :w="3" :head="11" />
      <SvgTex :x="117" :y="103" t="*kq*" anchor="middle" color="var(--c-force)" />
      <SvgTex :x="301" :y="103" t="−*kq*" anchor="middle" color="var(--c-force)" />
      <path d="M74 210V226M74 218H346M346 210V226" fill="none" stroke="var(--c-aux)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" />
      <SvgTex :x="210" :y="250" t="*x*_{1} − *x*_{2} = *ℓ* + *q*" anchor="middle" />
    </template>
    <g v-else :transform="mode === 'orbit' ? 'translate(20 35)' : 'translate(0 24)'">
      <template v-if="mode === 'position'">
        <VecArrow :x1="71" :y1="264" :x2="91.5" :y2="151" :w="2.1" :head="11" />
        <VecArrow :x1="71" :y1="264" :x2="324" :y2="142" :w="2.1" :head="11" />
        <SvgTex :x="51" :y="278" t="O" anchor="middle" />
        <SvgTex :x="228" :y="217" t="**r**_{1}" anchor="middle" />
        <SvgTex :x="57" :y="197" t="**r**_{2}" anchor="middle" />
        <VecArrow :x1="94" :y1="137" :x2="323" :y2="137" color="var(--slidev-theme-primary)" :w="3" :head="11" />
        <SvgTex :x="214" :y="121" t="**r**" anchor="middle" color="var(--slidev-theme-primary)" />
      </template>
      <template v-else-if="mode === 'force'">
        <path d="M94 137H334" class="aux" />
        <VecArrow :x1="94" :y1="137" :x2="185" :y2="137" color="var(--c-force)" :w="3.4" :head="11" />
        <VecArrow :x1="334" :y1="137" :x2="243" :y2="137" color="var(--c-force)" :w="3.4" :head="11" />
        <SvgTex :x="149" :y="122" t="−**F**" anchor="middle" color="var(--c-force)" />
        <SvgTex :x="286" :y="122" t="**F**" anchor="middle" color="var(--c-force)" />
        <VecArrow :x1="94" :y1="228" :x2="149" :y2="228" color="var(--c-acc)" :w="3" :head="11" />
        <VecArrow :x1="334" :y1="228" :x2="224" :y2="228" color="var(--c-acc)" :w="3" :head="11" />
        <SvgTex :x="121" :y="259" t="**a**_{2}" anchor="middle" color="var(--c-acc)" />
        <SvgTex :x="277" :y="259" t="**a**_{1}" anchor="middle" color="var(--c-acc)" />
      </template>
      <template v-else>
        <template v-if="mode === 'orbit'">
          <circle cx="174" cy="137" r="80" fill="none" stroke="var(--c-aux)" stroke-width="1.7" />
          <circle cx="174" cy="137" r="160" fill="none" stroke="var(--c-aux)" stroke-width="1.7" />
          <VecArrow :x1="94" :y1="137" :x2="94" :y2="190" color="var(--c-vel)" :w="3" :head="11" />
          <VecArrow :x1="334" :y1="137" :x2="334" :y2="31" color="var(--c-vel)" :w="3" :head="11" />
          <path d="M94 137H334" class="aux" />
        </template>
        <template v-else>
          <VecArrow :x1="174" :y1="137" :x2="323" :y2="137" color="var(--c-vel)" :w="2.8" :head="11" />
          <VecArrow :x1="174" :y1="137" :x2="109" :y2="137" color="var(--c-vel)" :w="2.8" :head="11" />
          <SvgTex :x="133" :y="121" t="**ρ**_{2}" anchor="middle" color="var(--c-vel)" />
          <SvgTex :x="251" :y="121" t="**ρ**_{1}" anchor="middle" color="var(--c-vel)" />
        </template>
        <circle cx="174" cy="137" r="5" fill="var(--c-hl)" />
        <SvgTex :x="174" :y="161" t="G" anchor="middle" color="var(--slidev-theme-primary)" />
        <path d="M94 211V227M94 219H334M334 211V227" fill="none" stroke="var(--c-ink)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
        <SvgTex :x="214" :y="245" t="*r*" anchor="middle" />
      </template>
      <circle cx="94" cy="137" r="14" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="334" cy="137" r="10" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <SvgTex :x="63" :y="106" t="*m*_{2}" anchor="middle" />
      <SvgTex :x="373" :y="142" t="*m*_{1}" anchor="middle" />
    </g>
  </svg>
</template>
