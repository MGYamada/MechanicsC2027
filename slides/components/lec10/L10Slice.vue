<script setup lang="ts">
defineProps<{ sphere?: boolean }>()
</script>

<template>
  <svg class="fig" viewBox="0 0 394 309" role="img" :aria-label="sphere ? '球を回転軸に垂直な薄い円板に分ける' : '円錐を頂点からの距離ごとに薄い円板に分ける'">
    <circle v-if="sphere" cx="194" cy="154" r="123" class="curve" />
    <g v-else>
      <path d="M63 37L194 275L325 37" class="curve" />
      <ellipse cx="194" cy="37" rx="131" ry="24" class="curve" />
      <path d="M194 37H325" class="aux" />
      <SvgTex :x="248" :y="31" t="*R*" />
      <path d="M59 37H26V275H194" class="aux" />
      <SvgTex :x="5" :y="160" t="*H*" />
    </g>
    <path d="M194 8V297" class="aux" />
    <g :transform="sphere?'translate(194 87)':'translate(194 120)'">
      <ellipse :rx="sphere?103:85" ry="18" fill="#dfe7f1" stroke="var(--c-vel)" stroke-width="2" />
      <path :d="'M0 0H'+(sphere?103:85)" stroke="var(--c-vel)" stroke-width="2" />
      <SvgTex :x="31" :y="-23" t="*s*(*z*)" color="var(--c-vel)" />
    </g>
    <path :d="sphere?'M194 154L297 87H346V154H194':'M279 120H346V275H194'" class="aux" />
    <SvgTex v-if="sphere" :x="256" :y="139" t="*R*" />
    <SvgTex :x="356" :y="sphere?126:205" t="*z*" />
    <circle cx="194" :cy="sphere?154:275" r="4" class="dot" />
    <text x="168" :y="sphere?170:287">O</text>
  </svg>
</template>
