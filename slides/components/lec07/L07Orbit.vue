<!-- 第7回：楕円の焦点から見た等時間の掃過面積と近点、遠点での速さ -->
<script setup lang="ts">
defineProps<{ mode: 'areas' | 'speed' }>()

// 離心率 1/2。離心近点角 u の焦点まわりの面積は u - e sin u に比例する。
const a = 160
const e = 0.5
const b = a * Math.sqrt(1 - e ** 2)
function sector(center: number) {
  let u = 0.36
  for (let i = 0; i < 8; i++)
    u -= (u - e * Math.sin(center + u) - 0.36) / (1 - e * Math.cos(center + u))
  const point = (t: number) => [210 + a * Math.cos(t), 160 - b * Math.sin(t)].join(' ')
  return 'M290 160L' + point(center - u) + 'A' + a + ' ' + b + ' 0 0 0 ' + point(center + u) + 'Z'
}
</script>

<template>
  <svg viewBox="0 0 420 320" class="fig" role="img" aria-label="楕円の焦点から見た等時間の掃過面積と近点、遠点での速さ">
    <template v-if="mode === 'areas'">
      <path :d="sector(0)" fill="#d8ebff" stroke="var(--c-vel)" stroke-width="1.7" />
      <path :d="sector(Math.PI)" fill="#ffedce" stroke="var(--c-hl)" stroke-width="1.7" />
      <SvgTex :x="111" :y="166" t="*S*" anchor="middle" />
      <SvgTex :x="339" :y="166" t="*S*" anchor="middle" />
      <SvgTex :x="250" :y="206" t="太陽" anchor="middle" />
    </template>
    <template v-else>
      <path d="M50 160H370" class="aux" />
      <VecArrow :x1="50" :y1="160" :x2="50" :y2="201" color="var(--c-vel)" :w="3" :head="11" />
      <VecArrow :x1="370" :y1="160" :x2="370" :y2="37" color="var(--c-vel)" :w="3" :head="11" />
      <SvgTex :x="29" :y="203" t="*v*_{2}" anchor="middle" color="var(--c-vel)" />
      <SvgTex :x="394" :y="53" t="*v*_{1}" anchor="middle" color="var(--c-vel)" />
      <SvgTex :x="173" :y="149" t="*r*_{2}" anchor="middle" />
      <SvgTex :x="328" :y="149" t="*r*_{1}" anchor="middle" />
      <SvgTex :x="27" :y="142" t="遠点" anchor="middle" :size="16" />
      <SvgTex :x="394" :y="187" t="近点" anchor="middle" :size="16" />
      <SvgTex :x="290" :y="189" t="O" anchor="middle" />
    </template>
    <ellipse cx="210" cy="160" :rx="a" :ry="b" class="curve" />
    <circle cx="290" cy="160" r="7" fill="var(--c-hl)" />
    <circle cx="50" cy="160" r="5" class="dot" />
    <circle cx="370" cy="160" r="5" class="dot" />

  </svg>
</template>
