<!-- 第10回：一定の角加速度で増す角速度と回転角 -->
<template>
  <svg viewBox="0 0 420 280" class="fig" role="img" aria-label="一定の角加速度で増す角速度と回転角">
    <path d="M68 229L348 47V229Z" fill="#e2f0ff" stroke="var(--c-vel)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
    <path d="M68 47H348" class="aux" />
    <VecArrow :x1="45" :y1="229" :x2="398" :y2="229" :w="1.8" :head="11" />
    <VecArrow :x1="68" :y1="244" :x2="68" :y2="18" :w="1.8" :head="11" />
    <SvgTex :x="51" :y="247" t="0" anchor="middle" />
    <SvgTex :x="348" :y="254" t="3" anchor="middle" />
    <SvgTex :x="49" :y="54" t="6" anchor="middle" />
    <SvgTex :x="390" :y="254" t="*t* (s)" anchor="middle" />
    <SvgTex :x="89" :y="27" t="*ω* (rad/s)" />
    <SvgTex :x="254" :y="182" t="9 rad" anchor="middle" color="var(--slidev-theme-primary)" :size="20" />
    <SvgTex :x="176" :y="98" t="*α* = 2 rad/s^{2}" anchor="middle" color="var(--c-vel)" />

  </svg>
</template>
