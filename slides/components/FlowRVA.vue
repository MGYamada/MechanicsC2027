<!--
  位置・速度・加速度を結ぶ微分と積分の関係図。
    diff  微分の矢印を強調する（既定 true）
    int   積分の矢印を強調する（既定 true）
    init  積分の矢印に初期条件を書き添える
-->
<script setup lang="ts">
withDefaults(defineProps<{ diff?: boolean, int?: boolean, init?: boolean }>(), { diff: true, int: true, init: false })

const boxes = [
  { x: 40, name: '位置', sym: '**r**(*t*)', c: 'var(--c-pos)' },
  { x: 325, name: '速度', sym: '**v**(*t*)', c: 'var(--c-vel)' },
  { x: 610, name: '加速度', sym: '**a**(*t*)', c: 'var(--c-acc)' },
]
const gaps = [
  { a: 198, b: 317, m: 257.5, init: '＋ 初期位置 **r**_{0}' },
  { a: 483, b: 602, m: 542.5, init: '＋ 初速度 **v**_{0}' },
]
</script>

<template>
  <svg :viewBox="init ? '0 0 800 150' : '0 0 800 128'" class="fig">
    <g v-for="b in boxes" :key="b.x">
      <rect :x="b.x" y="28" width="150" height="72" rx="8" fill="#fff" :style="{ stroke: b.c }" stroke-width="2.6" />
      <text :x="b.x + 75" y="52" text-anchor="middle" :style="{ fill: b.c, fontSize: '15px' }">{{ b.name }}</text>
      <SvgTex :x="b.x + 75" :y="86" :t="b.sym" :size="25" anchor="middle" :color="b.c" />
    </g>
    <g v-for="g in gaps" :key="g.a">
      <g :opacity="diff ? 1 : 0.25">
        <VecArrow :x1="g.a" :y1="52" :x2="g.b" :y2="52" :w="2.2" />
        <text :x="g.m" y="40" text-anchor="middle" style="font-size: 14px">時間で微分</text>
      </g>
      <g :opacity="int ? 1 : 0.25">
        <VecArrow :x1="g.b" :y1="78" :x2="g.a" :y2="78" color="var(--slidev-theme-primary)" :w="2.2" />
        <text :x="g.m" y="100" text-anchor="middle" style="font-size: 14px; fill: var(--slidev-theme-primary)">時間で積分</text>
        <SvgTex v-if="init" :x="g.m" :y="124" :t="g.init" :size="15" anchor="middle" color="var(--c-hl)" />
      </g>
    </g>
  </svg>
</template>
