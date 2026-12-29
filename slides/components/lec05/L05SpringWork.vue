<!-- 第5回：ばねの力 F = −kx のする仕事（F–x グラフの、符号つきの面積） -->
<template>
  <svg viewBox="0 0 410 276" class="fig">
    <polygon points="170,70 320,70 320,220 170,130" style="fill: var(--c-force); opacity: 0.16" />
    <path class="aux" d="M170 70 L170 130 M320 70 L320 220" />
    <VecArrow :x1="30" :y1="70" :x2="400" :y2="70" :w="1.8" />
    <VecArrow :x1="70" :y1="268" :x2="70" :y2="12" :w="1.8" />
    <SvgTex :x="46" :y="24" t="*F*" />
    <SvgTex :x="394" :y="60" t="*x*" />
    <SvgTex :x="54" :y="62" t="O" />
    <line x1="70" y1="70" x2="378" y2="254.8" style="stroke: var(--c-force)" stroke-width="3" stroke-linecap="round" />
    <SvgTex :x="170" :y="58" t="*x*_{\rm A}" anchor="middle" />
    <SvgTex :x="320" :y="58" t="*x*_{\rm B}" anchor="middle" />
    <SvgTex :x="245" :y="116" t="仕事 *W*" anchor="middle" :size="15" />
    <text x="245" y="136" text-anchor="middle" style="font-size: 13px; fill: var(--c-sub)">（負の面積）</text>
    <SvgTex :x="236" :y="238" t="*F* = −*kx*" :size="16" color="var(--c-force)" />
  </svg>
</template>
