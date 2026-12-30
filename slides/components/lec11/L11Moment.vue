<!-- 第11回：作用点を変えずに位置ベクトルの原点を取り替える -->
<template>
  <svg viewBox="0 0 420 280" class="fig" role="img" aria-label="作用点を変えずに位置ベクトルの原点を取り替える">
    <VecArrow :x1="53" :y1="230" :x2="249" :y2="205" color="var(--c-hl)" :w="2.6" :head="11" />
    <VecArrow :x1="53" :y1="230" :x2="202" :y2="91" :w="2" :head="11" />
    <VecArrow :x1="249" :y1="205" :x2="202" :y2="91" color="var(--slidev-theme-primary)" :w="2.2" :head="11" />
    <VecArrow :x1="202" :y1="91" :x2="360" :y2="49" color="var(--c-force)" :w="3" :head="11" />
    <circle cx="53" cy="230" r="5" class="dot" />
    <circle cx="249" cy="205" r="5" class="dot" />
    <circle cx="202" cy="91" r="6" class="dot" />
    <SvgTex :x="46" :y="257" t="O" anchor="middle" />
    <SvgTex :x="254" :y="233" t="A" anchor="middle" />
    <SvgTex :x="150" :y="248" t="**d**" anchor="middle" color="var(--c-hl)" />
    <SvgTex :x="104" :y="151" t="**r**_{i}" anchor="middle" />
    <SvgTex :x="239" :y="138" t="**r**_{i} − **d**" color="var(--slidev-theme-primary)" />
    <SvgTex :x="314" :y="40" t="**F**_{i}" anchor="middle" color="var(--c-force)" />
    <SvgTex :x="193" :y="79" t="作用点" anchor="end" color="var(--c-sub)" :size="17" />
  </svg>
</template>
