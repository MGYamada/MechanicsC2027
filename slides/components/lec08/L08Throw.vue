<!-- 第8回：回転しながら飛ぶ両端のおもりと放物線を描く重心 -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

defineProps<{ center?: boolean }>()
const X = (t: number) => 44 + 55 * t
const Y = (t: number) => 60 + 18 * (t-3) ** 2
const samples = Array.from({ length: 7 }, (_, i) => ({ x: X(i), y: Y(i), angle: -54 + 61 * i }))
const path = fnPath(Y, 0, 6, X, y => y)
</script>

<template>
  <svg viewBox="0 0 420 282" class="fig" role="img" aria-label="回転しながら飛ぶ両端のおもりと放物線を描く重心">
    <path v-if="center" :d="path" stroke="var(--c-hl)" stroke-width="2.6" fill="none" />
    <g v-for="p in samples" :key="p.x" :transform="'translate(' + p.x + ' ' + p.y + ') rotate(' + p.angle + ')'">
      <path d="M-31 0H31" fill="none" stroke="var(--c-ink)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" />
      <circle cx="-31" cy="0" r="7" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="31" cy="0" r="7" fill="var(--slidev-theme-primary)" stroke="var(--c-ink)" stroke-width="2" />
      <circle v-if="center" r="5.5" fill="var(--c-hl)" />
    </g>
    <g v-if="center">
      <SvgTex :x="207" :y="40" t="G" anchor="middle" />
      <VecArrow :x1="338" :y1="34" :x2="338" :y2="107" color="var(--c-force)" :w="3" :head="11" />
      <SvgTex :x="350" :y="80" t="**g**" color="var(--c-force)" />
    </g>
  </svg>
</template>
