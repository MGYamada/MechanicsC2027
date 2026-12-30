<!-- 第12回：エレベーター内での垂直抗力・重力・見かけの力 -->
<template>
  <svg viewBox="0 0 420 308" class="fig" role="img" aria-label="エレベーター内での垂直抗力・重力・見かけの力">
    <path d="M189 0V37" fill="none" stroke="var(--c-aux)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
    <rect x="71" y="37" width="236" height="225" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="2" />
    <rect x="156" y="249" width="66" height="12" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
    <circle cx="189" cy="129" r="13" fill="#dfe7f1" stroke="var(--c-aux)" stroke-width="1.7" />
    <path d="M189 143V201L169 247M189 201L209 247M160 186L189 151L218 186" fill="none" stroke="var(--c-aux)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
    <circle cx="189" cy="163" r="6" class="dot" />
    <VecArrow :x1="189" :y1="163" :x2="189" :y2="52" color="var(--c-force)" :w="3.3" :head="11" />
    <VecArrow :x1="158" :y1="163" :x2="158" :y2="235" color="var(--c-force)" :w="3" :head="11" />
    <VecArrow :x1="221" :y1="163" :x2="221" :y2="202" color="var(--c-hl)" :w="3" :head="11" />
    <SvgTex :x="202" :y="86" t="*N*" color="var(--c-force)" />
    <SvgTex :x="145" :y="224" t="*mg*" anchor="end" color="var(--c-force)" />
    <SvgTex :x="234" :y="205" t="*mA*" color="var(--c-hl)" />
    <VecArrow :x1="358" :y1="193" :x2="358" :y2="102" color="var(--c-acc)" :w="3.1" :head="11" />
    <SvgTex :x="371" :y="123" t="*A*" color="var(--c-acc)" />
    <SvgTex :x="189" :y="296" t="上向きに加速する場合" anchor="middle" color="var(--c-sub)" />
  </svg>
</template>
