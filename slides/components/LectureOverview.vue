<!-- 表題スライド下部の小図と説明。各図は 130 × 120 の範囲に描く。 -->
<script setup lang="ts">
defineProps<{ items: [string, string][] }>()
</script>

<template>
  <svg viewBox="0 0 883 122" class="fig">
    <g v-for="([title, detail], i) in items" :key="title" :transform="'translate(' + i * 296 + ' 0)'">
      <slot :name="'fig' + (i + 1)" />
      <text x="138" y="55" style="fill: var(--slidev-theme-primary); font-weight: 700">{{ title }}</text>
      <text x="138" y="82" style="font-size: 14px">{{ detail }}</text>
    </g>
  </svg>
</template>
