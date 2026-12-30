<!-- 第11回：平面内の板の位置と姿勢、点 P の速度の分解 -->
<script setup lang="ts">
defineProps<{ mode: 'coordinates' | 'rotation' | 'sum' }>()
</script>

<template>
  <svg viewBox="0 0 420 308" class="fig" role="img" aria-label="平面内の板の位置と姿勢、点 P の速度の分解">
    <ellipse cx="167" cy="185" rx="134" ry="65" transform="rotate(-30 167 185)" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.7" />
    <template v-if="mode === 'coordinates'">
      <VecArrow :x1="38" :y1="282" :x2="391" :y2="282" :w="1.6" :head="11" />
      <VecArrow :x1="38" :y1="282" :x2="38" :y2="23" :w="1.6" :head="11" />
      <SvgTex :x="24" :y="301" t="O" anchor="middle" />
      <SvgTex :x="401" :y="289" t="*x*" anchor="middle" />
      <SvgTex :x="24" :y="25" t="*y*" anchor="middle" />
      <path d="M167 282V185H38M167 185H355" class="aux" />
      <SvgTex :x="167" :y="302" t="*x*_{\rm G}" anchor="middle" color="var(--c-sub)" />
      <SvgTex :x="29" :y="190" t="*y*_{\rm G}" anchor="end" color="var(--c-sub)" />
      <VecArrow :x1="38" :y1="282" :x2="164" :y2="187" color="var(--c-hl)" :head="11" />
      <SvgTex :x="85" :y="215" t="**r**_{\rm G}" anchor="middle" color="var(--c-hl)" />
      <path d="M225 185A58 58 0 0 0 213.4 150.2" fill="none" stroke="var(--c-ink)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
      <SvgTex :x="245" :y="167" t="*θ*" anchor="middle" />
    </template>
    <template v-else>
      <RotationArrow :x="167" :y="185" :r="58" :from="84" :to="199" />
      <SvgTex :x="81" :y="142" t="*ω*" anchor="middle" color="var(--c-vel)" />
      <VecArrow :x1="263" :y1="113" :x2="212" :y2="45" color="var(--c-vel)" :w="3" :head="11" />
      <SvgTex :x="205" :y="68" t="**u**_{i}" anchor="end" color="var(--c-vel)" />
      <path d="M251 122L242 110L254 101" fill="none" stroke="var(--c-aux)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
      <template v-if="mode === 'sum'">
        <VecArrow :x1="263" :y1="113" :x2="383" :y2="113" color="var(--c-hl)" :w="2.8" :head="11" />
        <VecArrow :x1="212" :y1="45" :x2="332" :y2="45" color="var(--c-hl)" :w="1.9" :head="10" dash="5 4" />
        <VecArrow :x1="383" :y1="113" :x2="332" :y2="45" color="var(--c-vel)" :w="1.9" :head="10" dash="5 4" />
        <VecArrow :x1="263" :y1="113" :x2="332" :y2="45" color="var(--slidev-theme-primary)" :w="3.3" :head="11" />
        <SvgTex :x="342" :y="140" t="**v**_{\rm G}" anchor="middle" color="var(--c-hl)" />
        <SvgTex :x="294" :y="69" t="**v**_{i}" anchor="middle" color="var(--slidev-theme-primary)" />
        <VecArrow :x1="167" :y1="185" :x2="287" :y2="185" color="var(--c-hl)" :w="2.8" :head="11" />
        <SvgTex :x="220" :y="209" t="**v**_{\rm G}" anchor="middle" color="var(--c-hl)" />
      </template>
    </template>
    <VecArrow :x1="167" :y1="185" :x2="260" :y2="115" :w="2" :head="11" />
    <SvgTex :x="204" :y="134" t="**ρ**_{i}" anchor="middle" />
    <circle cx="167" cy="185" r="6" fill="var(--c-hl)" />
    <SvgTex :x="183" :y="211" t="G" anchor="middle" />
    <circle cx="263" cy="113" r="6" class="dot" />
    <SvgTex :x="267" :y="139" t="P" />
  </svg>
</template>
