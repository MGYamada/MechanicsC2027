<!-- 第5回：重力の位置エネルギー U = mgy と、ばねの位置エネルギー U = kx²/2 のグラフ -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const par = fnPath(u => u * u, -1.02, 1.02, u => 312 + 78 * u, v => 196 - 140 * v, 80)
</script>

<template>
  <svg viewBox="0 0 420 236" class="fig">
    <VecArrow :x1="36" :y1="196" :x2="190" :y2="196" :w="1.8" />
    <VecArrow :x1="36" :y1="196" :x2="36" :y2="16" :w="1.8" />
    <SvgTex :x="16" :y="28" t="*U*" />
    <SvgTex :x="182" :y="216" t="*y*" />
    <SvgTex :x="22" :y="212" t="O" :size="16" />
    <line x1="36" y1="196" x2="172" y2="48" class="curve" />
    <text x="110" y="232" text-anchor="middle" style="font-size: 14px">重力</text>

    <VecArrow :x1="222" :y1="196" :x2="408" :y2="196" :w="1.8" />
    <VecArrow :x1="312" :y1="204" :x2="312" :y2="16" :w="1.8" />
    <SvgTex :x="322" :y="28" t="*U*" />
    <SvgTex :x="400" :y="216" t="*x*" />
    <SvgTex :x="298" :y="212" t="O" :size="16" />
    <path class="curve" :d="par" />
    <text x="356" y="232" text-anchor="middle" style="font-size: 14px">ばねの力</text>
  </svg>
</template>
