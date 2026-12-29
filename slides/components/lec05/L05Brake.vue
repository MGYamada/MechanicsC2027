<!-- 第5回：粗い水平面を滑る物体が、動摩擦力を受けて止まるまで -->
<template>
  <svg viewBox="0 0 420 186" class="fig">
    <Ground :x1="16" :x2="404" :y="120" />
    <path class="aux" d="M114 124 L114 160 M330 124 L330 160" />
    <rect x="84" y="80" width="60" height="40" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
    <SvgTex :x="114" :y="106" t="*m*" anchor="middle" :size="16" />
    <rect x="300" y="80" width="60" height="40" fill="none" class="aux" />
    <VecArrow :x1="150" :y1="100" :x2="212" :y2="100" color="var(--c-vel)" :w="3" />
    <SvgTex :x="181" :y="90" t="*v*_{0}" anchor="middle" color="var(--c-vel)" />
    <VecArrow :x1="84" :y1="110" :x2="30" :y2="110" color="var(--c-force)" :w="3" />
    <SvgTex :x="56" :y="98" t="*μ*_{\rm k}*mg*" anchor="middle" :size="16" color="var(--c-force)" />
    <SvgTex :x="330" :y="68" t="*v* = 0" anchor="middle" :size="16" />
    <VecArrow :x1="222" :y1="152" :x2="114" :y2="152" :w="1.4" :head="9" color="var(--c-sub)" />
    <VecArrow :x1="222" :y1="152" :x2="330" :y2="152" :w="1.4" :head="9" color="var(--c-sub)" />
    <SvgTex :x="222" :y="176" t="*d*" anchor="middle" />
  </svg>
</template>
