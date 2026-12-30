<!-- 第12回：車内を進行方向へ歩く人の速度を地上から測る -->
<template>
  <svg viewBox="0 0 420 290" class="fig" role="img" aria-label="車内を進行方向へ歩く人の速度を地上から測る">
    <Ground :x1="6" :x2="412" :y="200" />
    <rect x="40" y="68" width="312" height="110" rx="12" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="2" />
    <g v-for="x in [80,121,272,313]" :key="x">
      <circle :cx="x" cy="189" r="11" class="dot" />
    </g>
    <circle cx="204" cy="98" r="10" class="dot" />
    <path d="M204 110L201 141L181 172M201 141L222 172M180 136L204 116L227 126" fill="none" stroke="var(--c-ink)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
    <VecArrow :x1="51" :y1="43" :x2="321" :y2="43" color="var(--c-hl)" :w="3.2" :head="11" />
    <SvgTex :x="188" :y="28" t="電車　10 m/s" anchor="middle" color="var(--c-hl)" />
    <VecArrow :x1="237" :y1="110" :x2="264" :y2="110" color="var(--c-vel)" :w="3" :head="9" />
    <SvgTex :x="272" :y="116" t="1 m/s" color="var(--c-vel)" />
    <VecArrow :x1="51" :y1="241" :x2="348" :y2="241" color="var(--c-vel)" :w="3.2" :head="11" />
    <SvgTex :x="200" :y="270" t="地上から　11 m/s" anchor="middle" color="var(--c-vel)" />
  </svg>
</template>
