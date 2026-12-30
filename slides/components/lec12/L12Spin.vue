<!-- 第12回：回転を速める台の接線加速度とオイラー力 -->
<script setup lang="ts">
defineProps<{ mode: 'euler' | 'start' }>()
</script>

<template>
  <svg viewBox="0 0 420 315" class="fig" role="img" aria-label="回転を速める台の接線加速度とオイラー力">
    <circle cx="166" cy="158" r="141" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.6" />
    <circle cx="166" cy="158" r="10" fill="white" stroke="var(--c-ink)" stroke-width="2" />
    <circle cx="166" cy="158" r="3" class="dot" />
    <path d="M177 158H262" class="aux" />
    <SvgTex :x="211" :y="185" t="*s*" anchor="middle" />
    <SvgTex :x="145" :y="183" t="O" anchor="middle" />
    <RotationArrow :x="166" :y="158" :r="87" :from="55" :to="202" color="var(--c-acc)" />
    <SvgTex :x="145" :y="125" t="角加速度" anchor="middle" color="var(--c-acc)" :size="17" />
    <template v-if="mode === 'euler'">
      <VecArrow :x1="262" :y1="158" :x2="262" :y2="46" color="var(--c-acc)" :w="3.1" :head="11" />
      <SvgTex :x="280" :y="43" t="接線加速度" color="var(--c-acc)" :size="17" />
    </template>
    <template v-else>
      <VecArrow :x1="262" :y1="158" :x2="262" :y2="46" color="var(--c-force)" :w="3.1" :head="11" />
      <SvgTex :x="283" :y="50" t="静止摩擦力" color="var(--c-force)" :size="17" />
    </template>
    <VecArrow :x1="262" :y1="158" :x2="262" :y2="270" color="var(--c-hl)" :w="3.1" :head="11" />
    <SvgTex :x="282" :y="277" t="オイラー力" color="var(--c-hl)" :size="17" />
    <circle cx="262" cy="158" r="6" class="dot" />
  </svg>
</template>
