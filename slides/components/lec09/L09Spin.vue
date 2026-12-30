<!-- 第9回：固定点まわりの並進と重心まわりの回転 -->
<script setup lang="ts">
defineProps<{ mode: 'both' | 'decompose' | 'compare' | 'rotation' }>()
</script>

<template>
  <svg viewBox="0 0 420 307" class="fig" role="img" aria-label="固定点まわりの並進と重心まわりの回転">
    <template v-if="mode === 'compare'">
      <SvgTex :x="20" :y="32" t="並進だけ" color="var(--slidev-theme-primary)" :size="16" />
      <path d="M30 92H395" class="aux" />
      <path d="M127 69L234 115" class="curve" />
      <VecArrow :x1="127" :y1="69" :x2="247" :y2="69" color="var(--c-vel)" :w="3" :head="11" />
      <VecArrow :x1="234" :y1="115" :x2="354" :y2="115" color="var(--c-vel)" :w="3" :head="11" />
      <circle cx="127" cy="69" r="7" class="dot" />
      <circle cx="234" cy="115" r="7" class="dot" />
      <circle cx="180.5" cy="92" r="5" fill="var(--c-hl)" />
      <SvgTex :x="170" :y="121" t="G" anchor="middle" />
      <path d="M24 151H396" class="aux" />
      <SvgTex :x="20" :y="180" t="回転だけ" color="var(--slidev-theme-primary)" :size="16" />
      <path d="M137 231H293" class="curve" />
      <VecArrow :x1="137" :y1="231" :x2="137" :y2="294" color="var(--c-vel)" :w="3" :head="11" />
      <VecArrow :x1="293" :y1="231" :x2="293" :y2="168" color="var(--c-vel)" :w="3" :head="11" />
      <circle cx="137" cy="231" r="7" class="dot" />
      <circle cx="293" cy="231" r="7" class="dot" />
      <circle cx="215" cy="231" r="5" fill="var(--c-hl)" />
      <SvgTex :x="215" :y="258" t="G" anchor="middle" />
    </template>
    <template v-else-if="mode === 'rotation'">
      <circle cx="206" cy="154" r="112" fill="none" stroke="var(--c-aux)" stroke-width="1.7" />
      <path d="M94 154H318" class="curve" />
      <VecArrow :x1="318" :y1="154" :x2="318" :y2="49" color="var(--c-vel)" :w="3" :head="11" />
      <VecArrow :x1="94" :y1="154" :x2="94" :y2="259" color="var(--c-vel)" :w="3" :head="11" />
      <circle cx="94" cy="154" r="12" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="318" cy="154" r="12" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="206" cy="154" r="5" fill="var(--c-hl)" />
      <SvgTex :x="206" :y="180" t="G" anchor="middle" />
      <SvgTex :x="73" :y="129" t="*m*" anchor="middle" />
      <SvgTex :x="344" :y="181" t="*m*" anchor="middle" />
      <SvgTex :x="150" :y="143" t="*a*" anchor="middle" />
      <SvgTex :x="262" :y="143" t="*a*" anchor="middle" />
      <SvgTex :x="332" :y="53" t="**u**_{1}" color="var(--c-vel)" />
      <SvgTex :x="77" :y="259" t="**u**_{2}" anchor="end" color="var(--c-vel)" />
      <RotationArrow :x="206" :y="154" :r="66" :from="27" :to="151" />
    </template>
    <template v-else>
      <VecArrow :x1="42" :y1="266" :x2="185" :y2="148" color="var(--c-hl)" :w="2.5" :head="11" />
      <path d="M110 148H260" fill="none" stroke="var(--c-ink)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
      <VecArrow :x1="185" :y1="148" :x2="355" :y2="148" color="var(--c-hl)" :w="3" :head="11" />
      <template v-if="mode === 'both'">
        <VecArrow :x1="42" :y1="266" :x2="260" :y2="148" :w="2" :head="11" />
        <VecArrow :x1="110" :y1="148" :x2="220" :y2="228" color="var(--c-vel)" :w="3" :head="11" />
        <VecArrow :x1="260" :y1="148" :x2="370" :y2="68" color="var(--c-vel)" :w="3" :head="11" />
        <SvgTex :x="202" :y="251" t="**v**_{2}" anchor="middle" color="var(--c-vel)" />
        <SvgTex :x="378" :y="74" t="**v**_{1}" color="var(--c-vel)" />
        <SvgTex :x="221" :y="201" t="**r**_{1}" anchor="middle" />
        <SvgTex :x="321" :y="136" t="**v**_{\rm G}" color="var(--c-hl)" />
      </template>
      <template v-else>
        <VecArrow :x1="110" :y1="148" :x2="110" :y2="228" color="var(--c-vel)" :w="3" :head="11" />
        <VecArrow :x1="260" :y1="148" :x2="260" :y2="68" color="var(--c-vel)" :w="3" :head="11" />
        <SvgTex :x="123" :y="235" t="*m***u**_{2}" color="var(--c-vel)" />
        <SvgTex :x="271" :y="70" t="*m***u**_{1}" color="var(--c-vel)" />
        <SvgTex :x="324" :y="133" t="**P**" color="var(--c-hl)" />
        <RotationArrow :x="185" :y="148" :r="52" :from="22" :to="150" />
      </template>
      <circle cx="110" cy="148" r="8" class="dot" />
      <circle cx="260" cy="148" r="8" class="dot" />
      <circle cx="185" cy="148" r="6" fill="var(--c-hl)" />
      <circle cx="42" cy="266" r="4" class="dot" />
      <SvgTex :x="29" :y="288" t="O" anchor="middle" />
      <SvgTex :x="185" :y="136" t="G" anchor="middle" color="var(--slidev-theme-primary)" />
      <SvgTex :x="87" :y="126" t="*m*" anchor="middle" />
      <SvgTex :x="274" :y="178" t="*m*" anchor="middle" />
      <SvgTex :x="82" :y="204" t="**r**_{\rm G}" anchor="middle" color="var(--c-hl)" />
    </template>
  </svg>
</template>
