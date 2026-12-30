<!-- 第7回：動径が掃く微小な三角形 -->
<template>
  <svg viewBox="0 0 420 265" class="fig" role="img" aria-label="動径が掃く微小な三角形">
    <path d="M46 211L315 211L355 96Z" fill="#ffefd3" stroke="var(--c-hl)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" />
    <path d="M355 96V211H315" class="aux" />
    <path d="M342 211V198H355" fill="none" stroke="var(--c-aux)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" />
    <VecArrow :x1="46" :y1="211" :x2="315" :y2="211" :w="2.6" :head="11" />
    <VecArrow :x1="46" :y1="211" :x2="355" :y2="96" :w="2.6" :head="11" />
    <path d="M296 230Q348 189 360 64" fill="none" stroke="var(--c-vel)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />
    <path d="M119 211A73 73 0 0 0 114.4 185.5" fill="none" stroke="var(--c-ink)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
    <SvgTex :x="150" :y="199" t="Δ*θ*" anchor="middle" />
    <SvgTex :x="206" :y="133" t="*r* + Δ*r*" anchor="middle" />
    <SvgTex :x="180" :y="237" t="*r*" anchor="middle" />
    <SvgTex :x="258" :y="190" t="Δ*S*" anchor="middle" color="var(--c-hl)" />
    <SvgTex :x="46" :y="235" t="O" anchor="middle" />
    <SvgTex :x="363" :y="161" t="≈ *r* Δ*θ*" :size="16" />
    <circle cx="315" cy="211" r="5" class="dot" />
    <circle cx="355" cy="96" r="5" class="dot" />
  </svg>
</template>
