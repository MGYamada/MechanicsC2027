<!-- 第2回：加速度 a で上昇するエレベーターの床の上の物体 -->
<template>
  <svg viewBox="0 0 380 300" class="fig">
    <line x1="190" y1="6" x2="190" y2="40" style="stroke: var(--c-aux)" stroke-width="2.4" />
    <rect x="110" y="40" width="160" height="210" fill="#fbfcfd" style="stroke: var(--c-ink)" stroke-width="2.4" />
    <rect x="160" y="200" width="60" height="49" fill="#eef1f4" style="stroke: var(--c-ink)" stroke-width="2" />

    <VecArrow :x1="180" :y1="224" :x2="180" :y2="291" color="var(--c-force)" :w="2.8" />
    <VecArrow :x1="202" :y1="249" :x2="202" :y2="154" color="var(--c-force)" :w="2.8" />
    <SvgTex :x="171" :y="288" t="*mg*" color="var(--c-force)" anchor="end" />
    <SvgTex :x="211" :y="168" t="*F*_{\rm N}" color="var(--c-force)" />

    <VecArrow :x1="302" :y1="172" :x2="302" :y2="108" color="var(--c-acc)" :w="2.8" />
    <text x="311" y="128" style="fill: var(--c-acc); font-size: 15px">加速度</text>
    <SvgTex :x="311" :y="152" t="*a*" color="var(--c-acc)" />

    <VecArrow :x1="66" :y1="250" :x2="66" :y2="186" :w="1.8" :head="10" />
    <SvgTex :x="57" :y="194" t="*y*" anchor="end" />
  </svg>
</template>
