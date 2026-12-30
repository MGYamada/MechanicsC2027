<!-- 第11回：斜面を転がる円板が受ける重力、垂直抗力と静止摩擦力 -->
<template>
  <svg viewBox="0 0 420 336" class="fig" role="img" aria-label="斜面を転がる円板が受ける重力、垂直抗力と静止摩擦力">
    <path d="M27 109.1L389 318.1H27Z" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" />
    <path d="M321 318.1A68 68 0 0 1 330.1 284.1" fill="none" stroke="var(--c-ink)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" />
    <SvgTex :x="294" :y="303" t="*φ*" anchor="middle" />
    <circle cx="203" cy="116" r="82" fill="white" stroke="var(--c-ink)" stroke-width="2" />
    <VecArrow :x1="162" :y1="187" :x2="243.5" :y2="45.8" color="var(--c-force)" :w="3.1" :head="11" />
    <VecArrow :x1="162" :y1="187" :x2="134.9" :y2="171.4" color="var(--c-force)" :w="3.1" :head="9" />
    <VecArrow :x1="203" :y1="116" :x2="203" :y2="304.2" color="var(--c-force)" :w="3.1" :head="11" />
    <circle cx="203" cy="116" r="5.5" fill="var(--c-hl)" />
    <circle cx="162" cy="187" r="4" class="dot" />
    <SvgTex :x="184" :y="110" t="G" anchor="middle" />
    <SvgTex :x="152" :y="214" t="C" anchor="middle" />
    <SvgTex :x="255" :y="38" t="*N*" color="var(--c-force)" />
    <SvgTex :x="123" :y="193" t="*f*" anchor="end" color="var(--c-force)" />
    <SvgTex :x="217" :y="284" t="*Mg*" color="var(--c-force)" />
    <VecArrow :x1="296" :y1="142" :x2="372" :y2="185.9" color="var(--c-sub)" :w="2.1" :head="11" />
    <SvgTex :x="358" :y="148" t="正の向き" anchor="middle" color="var(--c-sub)" :size="16" />
  </svg>
</template>
