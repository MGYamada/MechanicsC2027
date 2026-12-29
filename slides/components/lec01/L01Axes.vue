<!-- 第1回：直交座標系と点 P の座標 -->
<script setup lang="ts">
const O = [150, 205]
const ux = [-0.62, 0.62]
const [px, py, pz] = [70, 150, 120]
const Xf = [O[0] + px * ux[0], O[1] + px * ux[1]]
const Yf = [O[0] + py, O[1]]
const Q = [Xf[0] + py, Xf[1]]
const P = [Q[0], Q[1] - pz]
const xe = [O[0] + 150 * ux[0], O[1] + 150 * ux[1]]
</script>

<template>
  <svg viewBox="0 0 400 315" class="fig">
    <VecArrow :x1="O[0]" :y1="O[1]" :x2="xe[0]" :y2="xe[1]" :w="1.8" />
    <VecArrow :x1="O[0]" :y1="O[1]" :x2="375" :y2="O[1]" :w="1.8" />
    <VecArrow :x1="O[0]" :y1="O[1]" :x2="O[0]" :y2="30" :w="1.8" />
    <SvgTex :x="xe[0] - 14" :y="xe[1] + 12" t="*x*" />
    <SvgTex :x="382" :y="O[1] + 6" t="*y*" />
    <SvgTex :x="O[0]" :y="22" t="*z*" anchor="middle" />
    <SvgTex :x="O[0] - 20" :y="O[1] - 6" t="O" />
    <path class="aux" :d="`M${Xf[0]} ${Xf[1]} L${Q[0]} ${Q[1]} L${Yf[0]} ${Yf[1]} M${Q[0]} ${Q[1]} L${P[0]} ${P[1]}`" />
    <SvgTex :x="Xf[0] - 8" :y="Xf[1] + 4" t="*x*" anchor="end" :size="15" color="var(--c-sub)" />
    <SvgTex :x="Yf[0]" :y="Yf[1] - 9" t="*y*" anchor="middle" :size="15" color="var(--c-sub)" />
    <SvgTex :x="P[0] + 9" :y="(P[1] + Q[1]) / 2 + 5" t="*z*" :size="15" color="var(--c-sub)" />
    <circle :cx="P[0]" :cy="P[1]" r="5" class="dot" />
    <SvgTex :x="P[0] + 9" :y="P[1] - 8" t="P(*x*, *y*, *z*)" />
  </svg>
</template>
