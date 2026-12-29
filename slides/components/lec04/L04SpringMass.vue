<!--
  第4回：ばねにつけた物体と、その物体が受ける力。
    指定なし  ばねの力だけ
    drag      抵抗力を加える
    drive     外力を加える
-->
<script setup lang="ts">
import { springPath } from '../../utils/plot'

defineProps<{ drag?: boolean, drive?: boolean }>()

const spring = springPath(40, 132, 260, 132, 10, 9, 10)
</script>

<template>
  <svg :viewBox="drive ? '0 40 420 166' : drag ? '0 62 420 144' : '0 84 420 122'" class="fig">
    <rect x="30" y="96" width="10" height="54" fill="#9aa5b1" />
    <Ground :x1="30" :x2="404" :y="150" />
    <path class="aux" d="M215 110 L215 180 M285 150 L285 180" />
    <path :d="spring" fill="none" style="stroke: var(--c-ink)" stroke-width="1.6" stroke-linejoin="round" />
    <rect x="260" y="114" width="50" height="36" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
    <SvgTex :x="285" :y="138" t="*m*" anchor="middle" :size="16" />

    <VecArrow :x1="60" :y1="180" :x2="406" :y2="180" :w="1.6" :head="10" />
    <path d="M215 175 L215 185 M285 175 L285 185" style="stroke: var(--c-ink)" stroke-width="1.6" />
    <SvgTex :x="215" :y="202" t="O" anchor="middle" :size="16" />
    <SvgTex :x="285" :y="202" t="*x*" anchor="middle" :size="16" />

    <VecArrow :x1="285" :y1="102" :x2="225" :y2="102" color="var(--c-force)" :w="3" />
    <text x="219" y="107" text-anchor="end" style="font-size: 14px; fill: var(--c-force)">ばねの力</text>
    <template v-if="drag">
      <VecArrow :x1="285" :y1="80" :x2="243" :y2="80" color="var(--c-force)" :w="3" />
      <text x="237" y="85" text-anchor="end" style="font-size: 14px; fill: var(--c-force)">抵抗力</text>
      <VecArrow :x1="316" :y1="132" :x2="362" :y2="132" color="var(--c-vel)" :w="2.6" />
      <text x="368" y="137" style="font-size: 14px; fill: var(--c-vel)">速度</text>
    </template>
    <template v-if="drive">
      <VecArrow :x1="285" :y1="58" :x2="345" :y2="58" color="var(--c-hl)" :w="3" />
      <SvgTex :x="351" :y="63" t="外力 *F*(*t*)" :size="14" color="var(--c-hl)" />
    </template>
  </svg>
</template>
