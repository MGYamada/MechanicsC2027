<!-- 第2回：同じ時間ごとの位置。摩擦が無視できる面と、摩擦がある面 -->
<script setup lang="ts">
const a = [40, 120, 200, 280]
const b = [40, 150, 240, 310, 360]
const op = (k: number, n: number) => 0.22 + (0.78 * k) / (n - 1)
</script>

<template>
  <svg viewBox="0 0 420 275" class="fig">
    <text x="10" y="20">(a) 摩擦が無視できる面</text>
    <Ground :x1="10" :x2="410" :y="92" />
    <circle v-for="(x, k) in a" :key="x" :cx="x" cy="82" r="10" class="dot" :opacity="op(k, a.length)" />
    <VecArrow :x1="290" :y1="82" :x2="348" :y2="82" color="var(--c-vel)" :w="2.8" />
    <SvgTex :x="354" :y="88" t="**v**" color="var(--c-vel)" />
    <text x="210" y="124" text-anchor="middle" style="font-size: 15px; fill: var(--c-sub)">同じ時間ごとの位置の間隔が等しい</text>

    <text x="10" y="165">(b) 摩擦がある面</text>
    <Ground :x1="10" :x2="410" :y="237" />
    <circle v-for="(x, k) in b" :key="x" :cx="x" cy="227" r="10" class="dot" :opacity="op(k, b.length)" />
    <VecArrow :x1="370" :y1="227" :x2="402" :y2="227" color="var(--c-vel)" :w="2.8" :head="10" />
    <VecArrow :x1="350" :y1="227" :x2="322" :y2="227" color="var(--c-force)" :w="2.8" :head="10" />
    <text x="334" y="207" text-anchor="middle" style="fill: var(--c-force); font-size: 15px">摩擦力</text>
    <SvgTex :x="382" :y="212" t="**v**" color="var(--c-vel)" />
    <text x="210" y="268" text-anchor="middle" style="font-size: 15px; fill: var(--c-sub)">間隔が狭くなる（速度が変わる）</text>
  </svg>
</template>
