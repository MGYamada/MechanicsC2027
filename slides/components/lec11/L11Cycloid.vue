<!-- 第11回：円周上の印の描くサイクロイドと接触の瞬間の加速度 -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const R = 57
const path = fnPath(
  t => 205 - R * (1 - Math.cos(t)), -Math.PI, Math.PI,
  t => 210 + R * (t - Math.sin(t)), y => y, 180,
)
</script>

<template>
  <svg viewBox="0 0 420 260" class="fig" role="img" aria-label="円周上の印の描くサイクロイドと接触の瞬間の加速度">
    <Ground :x1="12" :x2="407" :y="205" />
    <circle cx="210" cy="148" r="57" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.5" />
    <path :d="path" fill="none" stroke="var(--slidev-theme-primary)" stroke-width="2.8" />
    <VecArrow :x1="210" :y1="148" :x2="286" :y2="148" color="var(--c-vel)" :w="2.7" :head="11" />
    <SvgTex :x="294" :y="153" t="*V*" anchor="middle" color="var(--c-vel)" />
    <circle cx="210" cy="148" r="5" fill="var(--c-hl)" />
    <SvgTex :x="195" :y="145" t="G" anchor="middle" />
    <VecArrow :x1="210" :y1="205" :x2="210" :y2="159" color="var(--c-acc)" :w="3.2" :head="11" />
    <SvgTex :x="246" :y="178" t="**a**_{\rm C}" anchor="middle" color="var(--c-acc)" />
    <circle cx="210" cy="205" r="5" fill="var(--slidev-theme-primary)" />
    <SvgTex :x="210" :y="242" t="C" anchor="middle" />
    <SvgTex :x="210" :y="49" t="印の軌跡（サイクロイド）" anchor="middle" color="var(--slidev-theme-primary)" />
  </svg>
</template>
