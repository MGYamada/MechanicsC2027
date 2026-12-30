<!-- 第10回：平行な2軸に垂直な面での位置ベクトルの和 -->
<template>
  <svg viewBox="0 0 420 302" class="fig" role="img" aria-label="平行な2軸に垂直な面での位置ベクトルの和">
    <ellipse cx="239" cy="159" rx="150" ry="99" transform="rotate(-23 239 159)" stroke="var(--c-aux)" stroke-width="1.6" fill="var(--c-box-bg)" />
    <VecArrow :x1="57" :y1="224" :x2="239" :y2="159" color="var(--c-hl)" :w="3" :head="11" />
    <VecArrow :x1="239" :y1="159" :x2="312" :y2="67" color="var(--c-vel)" :w="3" :head="11" />
    <VecArrow :x1="57" :y1="224" :x2="312" :y2="67" :w="2.3" :head="11" />
    <circle cx="57" cy="224" r="6" fill="var(--slidev-theme-primary)" />
    <circle cx="239" cy="159" r="6" fill="var(--c-hl)" />
    <circle cx="312" cy="67" r="6" class="dot" />
    <SvgTex :x="45" :y="248" t="O" anchor="middle" />
    <SvgTex :x="246" :y="181" t="G" />
    <SvgTex :x="332" :y="40" t="*m*_{i}" />
    <SvgTex :x="162" :y="134" t="**s**_{i}" anchor="middle" />
    <SvgTex :x="157" :y="215" t="**d**" anchor="middle" color="var(--c-hl)" />
    <SvgTex :x="289" :y="135" t="**s**_{i}′" color="var(--c-vel)" />
    <SvgTex :x="213" :y="291" t="軸の方向から見た図" anchor="middle" color="var(--c-sub)" :size="16" />
  </svg>
</template>
