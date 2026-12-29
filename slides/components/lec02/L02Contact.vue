<!-- 第2回：面から受ける力を、垂直抗力と摩擦力に分ける -->
<template>
  <svg viewBox="0 0 400 268" class="fig">
    <rect x="20" y="215" width="360" height="20" fill="#e9edf1" />
    <line x1="20" y1="215" x2="380" y2="215" style="stroke: var(--c-ink)" stroke-width="2" />
    <rect x="140" y="135" width="120" height="80" fill="#eef1f4" style="stroke: var(--c-ink)" stroke-width="2" />

    <VecArrow :x1="260" :y1="175" :x2="332" :y2="175" color="var(--c-sub)" :w="2.4" />
    <text x="298" y="163" text-anchor="middle" style="fill: var(--c-sub); font-size: 15px">引く力</text>

    <path class="aux" d="M130 215 L130 85 L200 85" />
    <VecArrow :x1="200" :y1="215" :x2="200" :y2="85" color="var(--c-force)" :w="2.6" />
    <VecArrow :x1="200" :y1="215" :x2="130" :y2="215" color="var(--c-force)" :w="2.6" />
    <VecArrow :x1="200" :y1="215" :x2="130" :y2="85" color="var(--c-force)" :w="3.6" :head="14" />

    <text x="122" y="80" text-anchor="end" style="fill: var(--c-force)">面から受ける力</text>
    <SvgTex :x="209" :y="102" t="垂直抗力 **F**_{\rm N}" color="var(--c-force)" :size="16" />
    <SvgTex :x="124" :y="258" t="摩擦力 **F**_{\rm f}" color="var(--c-force)" :size="16" anchor="end" />
  </svg>
</template>
