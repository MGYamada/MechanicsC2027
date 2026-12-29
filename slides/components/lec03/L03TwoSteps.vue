<!-- 第3回：速度の方程式を解いてから、積分して位置を求める（2段階の手順） -->
<template>
  <svg viewBox="0 0 883 92" class="fig">
    <rect x="50" y="10" width="270" height="70" rx="8" fill="#fff" style="stroke: var(--slidev-theme-primary)" stroke-width="2.2" />
    <text x="185" y="38" text-anchor="middle" style="font-size: 15px">運動方程式</text>
    <text x="185" y="63" text-anchor="middle" style="font-size: 15px">（速度の1階微分方程式）</text>

    <VecArrow :x1="326" :y1="45" :x2="406" :y2="45" :w="2.2" :head="10" />
    <text x="364" y="34" text-anchor="middle" style="font-size: 14px; fill: var(--c-sub)">解く</text>
    <SvgTex :x="364" :y="72" t="初速度 **v**_{0}" :size="14" anchor="middle" color="var(--c-sub)" />

    <rect x="412" y="10" width="150" height="70" rx="8" fill="#fff" style="stroke: var(--c-vel)" stroke-width="2.2" />
    <text x="487" y="35" text-anchor="middle" style="font-size: 14px; fill: var(--c-vel)">速度</text>
    <SvgTex :x="487" :y="65" t="**v**(*t*)" :size="19" anchor="middle" color="var(--c-vel)" />

    <VecArrow :x1="568" :y1="45" :x2="664" :y2="45" :w="2.2" :head="10" />
    <text x="614" y="34" text-anchor="middle" style="font-size: 14px; fill: var(--c-sub)">積分する</text>
    <SvgTex :x="614" :y="72" t="初期位置 **r**_{0}" :size="14" anchor="middle" color="var(--c-sub)" />

    <rect x="670" y="10" width="150" height="70" rx="8" fill="#fff" style="stroke: var(--c-ink)" stroke-width="2.2" />
    <text x="745" y="35" text-anchor="middle" style="font-size: 14px">位置</text>
    <SvgTex :x="745" :y="65" t="**r**(*t*)" :size="19" anchor="middle" />
  </svg>
</template>
