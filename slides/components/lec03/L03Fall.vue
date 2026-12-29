<!--
  第3回：重力と抵抗力を受けて落下する物体。
    指定なし  落下の途中（抵抗力 < 重力）
    balance   終端速度（抵抗力 = 重力）
-->
<script setup lang="ts">
const props = defineProps<{ balance?: boolean }>()

const L = props.balance ? 100 : 55
</script>

<template>
  <svg viewBox="0 0 420 290" class="fig">
    <VecArrow :x1="60" :y1="50" :x2="60" :y2="250" :w="1.8" />
    <text x="60" y="274" text-anchor="middle" style="font-size: 14px; fill: var(--c-sub)">下向きが正</text>

    <VecArrow :x1="210" :y1="140" :x2="210" :y2="240" color="var(--c-force)" :w="3.2" />
    <VecArrow :x1="210" :y1="140" :x2="210" :y2="140 - L" color="var(--c-force)" :w="3.2" />
    <circle cx="210" cy="140" r="22" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
    <SvgTex :x="222" :y="236" t="重力 *mg*" color="var(--c-force)" :size="16" />
    <SvgTex :x="222" :y="140 - L + 13" :t="balance ? '抵抗力 *bv*_{∞}' : '抵抗力 *bv*'" color="var(--c-force)" :size="16" />

    <VecArrow :x1="330" :y1="105" :x2="330" :y2="175" color="var(--c-vel)" :w="3" />
    <SvgTex :x="330" :y="198" :t="balance ? '速度 *v*_{∞}' : '速度 *v*'" anchor="middle" color="var(--c-vel)" :size="16" />
    <text v-if="balance" x="330" y="220" text-anchor="middle" style="font-size: 14px; fill: var(--c-vel)">（一定）</text>
  </svg>
</template>
