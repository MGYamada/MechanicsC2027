<!-- 第9回：台車が連結したときの運動エネルギーの内訳 -->
<script setup lang="ts">
defineProps<{ joined?: boolean }>()
</script>

<template>
  <svg viewBox="0 0 420 286" class="fig" role="img" aria-label="台車が連結したときの運動エネルギーの内訳">
    <SvgTex :x="33" :y="45" t="衝突前" color="var(--slidev-theme-primary)" :size="17" />
    <SvgTex :x="385" :y="45" t="9 J" anchor="end" />
    <rect x="33" y="62" width="232" height="57" fill="#d5eaff" />
    <rect x="265" y="62" width="116" height="57" fill="#ffebc7" />
    <SvgTex :x="149" :y="96" t="並進  6 J" anchor="middle" color="var(--slidev-theme-primary)" :size="17" />
    <SvgTex :x="323" :y="96" t="相対  3 J" anchor="middle" :size="16" />
    <template v-if="joined">
      <SvgTex :x="33" :y="179" t="連結後" color="var(--slidev-theme-primary)" :size="17" />
      <SvgTex :x="385" :y="179" t="6 J" anchor="end" />
      <rect x="33" y="197" width="232" height="57" fill="#d5eaff" />
      <rect x="265" y="197" width="116" height="57" class="aux" />
      <SvgTex :x="149" :y="231" t="並進  6 J" anchor="middle" color="var(--slidev-theme-primary)" :size="17" />
      <SvgTex :x="323" :y="231" t="3 J 減少" anchor="middle" color="var(--c-sub)" :size="15" />
    </template>
    <template v-else>
      <SvgTex :x="33" :y="179" t="台車ごとの内訳" color="var(--slidev-theme-primary)" :size="17" />
      <SvgTex :x="385" :y="179" t="9 J" anchor="end" />
      <rect x="33" y="197" width="309.33" height="57" fill="#dce4ec" />
      <rect x="342.33" y="197" width="38.67" height="57" fill="#aab9c9" />
      <SvgTex :x="186" :y="231" t="台車 1    8 J" anchor="middle" :size="17" />
      <SvgTex :x="362" :y="231" t="1 J" anchor="middle" :size="15" />
      <SvgTex :x="361" :y="277" t="台車 2" anchor="middle" :size="15" />
    </template>
  </svg>
</template>
