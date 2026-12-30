<!-- 第12回：回転の速さで増える必要な静止摩擦力と、その上限 -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'
const need = fnPath(x => x * x, 0, 1.29, x => 62 + x * 221, y => 237 - y * 117)
</script>

<template>
  <svg viewBox="0 0 420 288" class="fig" role="img" aria-label="回転の速さで増える必要な静止摩擦力と、その上限">
    <VecArrow :x1="62" :y1="237" :x2="401" :y2="237" :w="1.8" :head="11" />
    <VecArrow :x1="62" :y1="237" :x2="62" :y2="14" :w="1.8" :head="11" />
    <SvgTex :x="46" :y="259" t="O" anchor="middle" />
    <SvgTex :x="375" :y="267" t="|Ω|" anchor="middle" />
    <SvgTex :x="76" :y="25" t="力の大きさ" />
    <path d="M283 120V237" class="aux" />
    <path d="M62 120H386" fill="none" stroke="var(--c-hl)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" />
    <path :d="need" fill="none" stroke="var(--c-force)" stroke-width="3" />
    <circle cx="283" cy="120" r="5" class="dot" />
    <SvgTex :x="283" :y="267" t="上限" anchor="middle" />
    <SvgTex :x="77" :y="103" t="最大静止摩擦力" color="var(--c-hl)" />
    <SvgTex :x="277" :y="55" t="*m*Ω^{2}*s*" anchor="middle" color="var(--c-force)" />
  </svg>
</template>
