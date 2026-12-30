<!-- 第8回：選ぶ系によって変わる接触力の分類 -->
<script setup lang="ts">
defineProps<{ compare?: boolean }>()
</script>

<template>
  <svg viewBox="0 0 420 306" class="fig" role="img" aria-label="選ぶ系によって変わる接触力の分類">
    <g v-for="i in (compare ? [0,1] : [1])" :key="i" :transform="'translate(0,' + (compare ? 155*i : 78) + ')'">
      <Ground :x1="25" :x2="399" :y="113" />
      <rect x="117" y="55" width="94" height="58" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <rect x="211" y="55" width="83" height="58" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="2" />
      <rect :x="i ? 97 : 205" y="40" :width="i ? 220 : 112" height="93" rx="12" fill="none" stroke="var(--slidev-theme-primary)" stroke-width="2" stroke-dasharray="6 5" />
      <VecArrow :x1="44" :y1="81" :x2="117" :y2="81" color="var(--c-force)" :w="3" :head="11" />
      <SvgTex :x="73" :y="67" t="手" anchor="middle" color="var(--c-force)" :size="16" />
      <VecArrow :x1="211" :y1="79" :x2="153" :y2="79" color="var(--c-hl)" :w="3" :head="11" />
      <VecArrow :x1="211" :y1="79" :x2="269" :y2="79" color="var(--c-hl)" :w="3" :head="11" />
      <SvgTex :x="158" :y="104" t="A" anchor="middle" />
      <SvgTex :x="256" :y="104" t="B" anchor="middle" />
      <text x="211" y="25" text-anchor="middle" style="fill: var(--slidev-theme-primary)">{{ i ? 'A と B を含む系' : 'B だけの系' }}</text>
    </g>
  </svg>
</template>
