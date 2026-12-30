<!-- 第12回：回転軸に平行な位置成分と垂直な位置成分 -->
<template>
  <svg viewBox="0 0 420 302" class="fig" role="img" aria-label="回転軸に平行な位置成分と垂直な位置成分">
    <VecArrow :x1="109" :y1="278" :x2="109" :y2="16" :w="1.9" :head="11" />
    <SvgTex :x="88" :y="26" t="*z*" anchor="middle" />
    <VecArrow :x1="109" :y1="101" :x2="280" :y2="101" color="var(--slidev-theme-primary)" :w="2.5" :head="11" />
    <VecArrow :x1="109" :y1="255" :x2="280" :y2="101" :w="2.2" :head="11" />
    <VecArrow :x1="109" :y1="255" :x2="109" :y2="101" color="var(--c-hl)" :w="3.3" :head="11" />
    <VecArrow :x1="280" :y1="101" :x2="402" :y2="101" color="var(--c-force)" :w="3.4" :head="11" />
    <circle cx="109" cy="255" r="5" class="dot" />
    <circle cx="109" cy="101" r="4" class="dot" />
    <circle cx="280" cy="101" r="6" class="dot" />
    <path d="M124 101V116H109" fill="none" stroke="var(--c-aux)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" />
    <SvgTex :x="87" :y="276" t="O" anchor="middle" />
    <SvgTex :x="85" :y="191" t="平行" anchor="middle" color="var(--c-hl)" />
    <SvgTex :x="205" :y="86" t="**s**" anchor="middle" color="var(--slidev-theme-primary)" />
    <SvgTex :x="220" :y="193" t="**r**^{′}" anchor="middle" />
    <SvgTex :x="281" :y="130" t="P" anchor="middle" />
    <SvgTex :x="354" :y="82" t="*m*Ω^{2}*s*" anchor="middle" color="var(--c-force)" />
    <SvgTex :x="136" :y="40" t="**Ω**" anchor="middle" />
  </svg>
</template>
