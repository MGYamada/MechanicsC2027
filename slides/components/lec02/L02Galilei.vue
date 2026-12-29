<!-- 第2回：慣性系 S と、それに対して一定の速度 V で動く座標系 S′ -->
<script setup lang="ts">
const O = [45, 265]
const Op = [215, 190]
const P = [345, 70]
const pc = 'var(--slidev-theme-primary)'
</script>

<template>
  <svg viewBox="0 0 420 295" class="fig">
    <!-- S -->
    <VecArrow :x1="O[0]" :y1="O[1]" :x2="408" :y2="O[1]" :w="1.8" />
    <VecArrow :x1="O[0]" :y1="O[1]" :x2="O[0]" :y2="22" :w="1.8" />
    <SvgTex :x="26" :y="274" t="O" />
    <SvgTex :x="398" :y="286" t="*x*" />
    <SvgTex :x="24" :y="32" t="*y*" />
    <text x="56" y="40">S</text>
    <!-- S′ -->
    <VecArrow :x1="Op[0]" :y1="Op[1]" :x2="408" :y2="Op[1]" :w="1.8" :color="pc" />
    <VecArrow :x1="Op[0]" :y1="Op[1]" :x2="Op[0]" :y2="22" :w="1.8" :color="pc" />
    <SvgTex :x="222" :y="209" t="O^{′}" :color="pc" />
    <SvgTex :x="394" :y="210" t="*x*^{′}" :color="pc" />
    <SvgTex :x="207" :y="32" t="*y*^{′}" :color="pc" anchor="end" />
    <SvgTex :x="226" :y="42" t="S^{′}" :color="pc" :size="16" />
    <!-- ベクトル -->
    <VecArrow :x1="O[0]" :y1="O[1]" :x2="Op[0]" :y2="Op[1]" color="var(--c-hl)" :w="2.6" />
    <VecArrow :x1="O[0]" :y1="O[1]" :x2="P[0]" :y2="P[1]" :w="2.6" />
    <VecArrow :x1="Op[0]" :y1="Op[1]" :x2="P[0]" :y2="P[1]" :color="pc" :w="2.6" />
    <circle :cx="P[0]" :cy="P[1]" r="5.5" class="dot" />
    <SvgTex :x="355" :y="66" t="P" />
    <SvgTex :x="98" :y="198" t="**r**" />
    <SvgTex :x="292" :y="144" t="**r**^{′}" :color="pc" />
    <SvgTex :x="132" :y="254" t="**V***t*" color="var(--c-hl)" />
    <VecArrow :x1="238" :y1="232" :x2="293" :y2="208" color="var(--c-hl)" :w="2.2" :head="10" />
    <SvgTex :x="299" :y="226" t="**V**" color="var(--c-hl)" />
  </svg>
</template>
