<!-- 第12回：車内で傾く糸と、重力・張力・並進による見かけの力 -->
<template>
  <svg viewBox="0 0 420 312" class="fig" role="img" aria-label="車内で傾く糸と、重力・張力・並進による見かけの力">
    <path d="M31 40H384" fill="none" stroke="var(--c-ink)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" />
    <path d="M248 40L164 180" class="curve" />
    <path d="M248 40V245" class="aux" />
    <circle cx="248" cy="40" r="4" class="dot" />
    <VecArrow :x1="275" :y1="19" :x2="371" :y2="19" color="var(--c-acc)" :w="2.8" :head="11" />
    <SvgTex :x="390" :y="24" t="**A**" anchor="middle" color="var(--c-acc)" />
    <path d="M248 100A60 60 0 0 1 217.1 91.45" fill="none" stroke="var(--c-ink)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" />
    <SvgTex :x="227" :y="123" t="*θ*" anchor="middle" />
    <VecArrow :x1="164" :y1="180" :x2="224" :y2="80" color="var(--c-force)" :w="3.4" :head="11" />
    <VecArrow :x1="164" :y1="180" :x2="164" :y2="280" color="var(--c-force)" :w="3.4" :head="11" />
    <VecArrow :x1="164" :y1="180" :x2="104" :y2="180" color="var(--c-hl)" :w="3.4" :head="11" />
    <circle cx="164" cy="180" r="8" class="dot" />
    <SvgTex :x="195" :y="103" t="*T*" anchor="end" color="var(--c-force)" />
    <SvgTex :x="93" :y="187" t="*mA*" anchor="end" color="var(--c-hl)" />
    <SvgTex :x="178" :y="269" t="*mg*" color="var(--c-force)" />
    <SvgTex :x="317" :y="181" t="鉛直方向" anchor="middle" color="var(--c-sub)" :size="16" />
  </svg>
</template>
