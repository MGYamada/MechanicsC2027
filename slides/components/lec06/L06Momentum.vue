<!-- 第6回：同じ速度で進む質量の異なる台車の運動量 -->
<template>
  <svg viewBox="0 0 420 248" class="fig" role="img" aria-label="同じ速度で進む質量の異なる台車の運動量">
    <g v-for="i in [1, 2]" :key="i" :transform="'translate(0,' + (i-1)*120 + ')'">
      <Ground :x1="20" :x2="394" :y="100" />
      <rect x="55" y="55" width="100" height="30" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <rect v-if="i === 2" x="55" y="25" width="100" height="30" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle v-for="x in [75, 135]" :key="x" :cx="x" cy="92" r="8" class="dot" />
      <SvgTex :x="105" :y="76" t="*m*" anchor="middle" />
      <SvgTex v-if="i === 2" :x="105" :y="46" t="*m*" anchor="middle" />
      <VecArrow :x1="163" :y1="70" :x2="163 + 105*i" :y2="70" color="var(--c-vel)" :w="3" />
      <SvgTex :x="163 + 52*i" :y="55" :t="i === 1 ? '**p**' : '2**p**'" color="var(--c-vel)" anchor="middle" />
    </g>
  </svg>
</template>
