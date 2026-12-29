<!-- 第2回：押し合う2つの物体。全体の図と、物体ごとに受ける力を描いた図 -->
<template>
  <svg viewBox="0 0 430 290" class="fig">
    <!-- (a) -->
    <text x="10" y="18">(a) 全体</text>
    <Ground :x1="20" :x2="410" :y="100" />
    <rect x="140" y="48" width="80" height="52" fill="#eef1f4" style="stroke: var(--c-ink)" stroke-width="2" />
    <rect x="220" y="60" width="50" height="40" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
    <text x="180" y="81" text-anchor="middle" style="font-size: 17px">A</text>
    <text x="245" y="87" text-anchor="middle" style="font-size: 17px">B</text>
    <VecArrow :x1="62" :y1="74" :x2="138" :y2="74" color="var(--c-force)" :w="3" />
    <SvgTex :x="94" :y="62" t="*F*" color="var(--c-force)" anchor="middle" />
    <VecArrow :x1="180" :y1="30" :x2="240" :y2="30" color="var(--c-acc)" :w="2.8" />
    <SvgTex :x="247" :y="36" t="*a*" color="var(--c-acc)" />

    <!-- (b) -->
    <text x="10" y="162">(b) 物体ごとに、受ける力を描く</text>
    <Ground :x1="20" :x2="410" :y="262" />
    <rect x="95" y="210" width="80" height="52" fill="#eef1f4" style="stroke: var(--c-ink)" stroke-width="2" />
    <rect x="300" y="222" width="50" height="40" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
    <text x="135" y="243" text-anchor="middle" style="font-size: 17px">A</text>
    <text x="325" y="249" text-anchor="middle" style="font-size: 17px">B</text>
    <VecArrow :x1="17" :y1="236" :x2="93" :y2="236" color="var(--c-force)" :w="3" />
    <SvgTex :x="50" :y="224" t="*F*" color="var(--c-force)" anchor="middle" />
    <VecArrow :x1="226" :y1="236" :x2="177" :y2="236" color="var(--c-hl)" :w="3" />
    <SvgTex :x="204" :y="224" t="*f*" color="var(--c-hl)" anchor="middle" />
    <VecArrow :x1="249" :y1="242" :x2="298" :y2="242" color="var(--c-hl)" :w="3" />
    <SvgTex :x="272" :y="230" t="*f*" color="var(--c-hl)" anchor="middle" />
  </svg>
</template>
