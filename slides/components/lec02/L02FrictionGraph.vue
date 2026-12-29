<!-- 第2回：加える力と摩擦力の大きさの関係（静止摩擦力から動摩擦力へ） -->
<template>
  <svg viewBox="0 0 420 290" class="fig">
    <VecArrow :x1="60" :y1="250" :x2="404" :y2="250" :w="1.8" />
    <VecArrow :x1="60" :y1="250" :x2="60" :y2="26" :w="1.8" />
    <SvgTex :x="42" :y="258" t="O" />
    <text x="70" y="22" style="font-size: 15px">摩擦力の大きさ</text>
    <text x="402" y="238" text-anchor="end" style="font-size: 15px">加える力</text>

    <path class="aux" d="M60 90 L220 90 M60 130 L220 130 M220 250 L220 130" />
    <line x1="220" y1="90" x2="220" y2="130" style="stroke: var(--c-force)" stroke-width="2.2" stroke-dasharray="5 4" />
    <line x1="60" y1="250" x2="220" y2="90" style="stroke: var(--c-force)" stroke-width="3" stroke-linecap="round" />
    <line x1="220" y1="130" x2="392" y2="130" style="stroke: var(--c-force)" stroke-width="3" stroke-linecap="round" />
    <circle cx="220" cy="90" r="5" style="fill: var(--c-force)" />

    <SvgTex :x="53" :y="96" t="*μ*_{\rm s}*F*_{\rm N}" anchor="end" :size="16" />
    <SvgTex :x="53" :y="136" t="*μ*_{\rm k}*F*_{\rm N}" anchor="end" :size="16" />
    <text x="230" y="82" style="font-size: 15px">最大静止摩擦力</text>
    <text x="112" y="224" style="fill: var(--c-force); font-size: 15px">静止摩擦力</text>
    <text x="306" y="120" text-anchor="middle" style="fill: var(--c-force); font-size: 15px">動摩擦力</text>
    <text x="140" y="274" text-anchor="middle" style="fill: var(--c-sub); font-size: 15px">滑らない</text>
    <text x="306" y="274" text-anchor="middle" style="fill: var(--c-sub); font-size: 15px">滑る</text>
  </svg>
</template>
