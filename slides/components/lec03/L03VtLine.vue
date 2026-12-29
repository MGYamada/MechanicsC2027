<!--
  第3回：等加速度運動の v–t グラフ。
    指定なし  傾きが加速度
    area      面積（長方形＋三角形）が変位
-->
<script setup lang="ts">
defineProps<{ area?: boolean }>()

const Y = (x: number) => 190 - 0.436 * (x - 55)
</script>

<template>
  <svg viewBox="0 0 410 290" class="fig">
    <template v-if="area">
      <path d="M55 190 L330 190 L330 250 L55 250 Z" style="fill: var(--c-vel)" opacity="0.18" />
      <path :d="`M55 190 L330 ${Y(330)} L330 190 Z`" style="fill: var(--c-hl)" opacity="0.24" />
      <path class="aux" :d="`M55 190 L330 190 M330 ${Y(330)} L330 250`" />
    </template>
    <template v-else>
      <path class="aux" :d="`M150 ${Y(150)} L250 ${Y(150)} L250 ${Y(250)}`" />
    </template>

    <VecArrow :x1="55" :y1="250" :x2="402" :y2="250" :w="1.8" />
    <VecArrow :x1="55" :y1="250" :x2="55" :y2="16" :w="1.8" />
    <SvgTex :x="34" :y="26" t="*v*" />
    <SvgTex :x="38" :y="266" t="O" />
    <SvgTex :x="48" :y="195" t="*v*_{0}" anchor="end" />
    <line x1="55" y1="190" x2="375" :y2="Y(375)" style="stroke: var(--c-vel)" stroke-width="3" stroke-linecap="round" />

    <template v-if="area">
      <SvgTex :x="392" :y="270" t="*t*^{′}" />
      <SvgTex :x="330" :y="270" t="*t*" anchor="middle" />
      <SvgTex :x="192" :y="226" t="*v*_{0}*t*" anchor="middle" color="var(--c-vel)" />
      <SvgTex :x="252" :y="166" t="½ *at*^{2}" anchor="middle" color="var(--c-hl)" />
      <SvgTex :x="339" :y="136" t="*at*" :size="16" />
      <SvgTex :x="339" :y="226" t="*v*_{0}" :size="16" />
    </template>
    <template v-else>
      <SvgTex :x="396" :y="270" t="*t*" />
      <SvgTex :x="200" :y="167" t="Δ*t*" anchor="middle" :size="16" />
      <SvgTex :x="258" :y="133" t="*a*Δ*t*" :size="16" />
      <SvgTex :x="138" :y="112" t="傾き *a*" anchor="middle" :size="16" color="var(--c-vel)" />
    </template>
  </svg>
</template>
