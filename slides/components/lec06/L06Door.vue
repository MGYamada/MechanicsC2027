<!-- 第6回：ドアを上から見たときの作用線と回転軸 -->
<script setup lang="ts">
import { arcPath } from '../../utils/plot'

defineProps<{ mode: 'push' | 'arm' | 'compare' }>()
</script>

<template>
  <svg viewBox="0 0 420 298" class="fig" role="img" aria-label="ドアを上から見たときの作用線と回転軸">
    <template v-if="mode === 'compare'">
      <g v-for="(a, i) in [90, 30, 0]" :key="i" :transform="'translate(0,'+i*95+')'">
        <rect x="83" y="82" width="200" height="10" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
        <circle cx="83" cy="87" r="6" class="dot" />
        <VecArrow :x1="263" :y1="87" :x2="263+75*Math.cos(a*Math.PI/180)" :y2="87-75*Math.sin(a*Math.PI/180)" color="var(--c-force)" :w="3" />
        <SvgTex :x="34" :y="91" :t="a+'°'" anchor="middle" />

      </g>
    </template>
    <template v-else>
      <rect x="50" y="214" width="245" height="16" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="50" cy="222" r="7" class="dot" />
      <SvgTex :x="50" :y="251" t="O" anchor="middle" />
      <VecArrow :x1="50" :y1="202" :x2="270" :y2="202" :w="1.7" :head="10" />
      <SvgTex :x="160" :y="190" t="**r**" anchor="middle" />
      <template v-if="mode === 'push'">
        <path d="M295 222A245 245 0 0 0 223.2 48.8L50 222" class="aux" />
        <VecArrow :x1="270" :y1="222" :x2="270" :y2="76" color="var(--c-force)" :w="3.2" :head="11" />
        <SvgTex :x="283" :y="85" t="**F**" color="var(--c-force)" />
        <RotationArrow :x="50" :y="222" :r="82" :from="19" :to="43" />
        <SvgTex :x="97" :y="278" t="ちょうつがい" anchor="middle" color="var(--c-sub)" :size="15" />
        <SvgTex :x="270" :y="256" t="取っ手" anchor="middle" color="var(--c-sub)" :size="15" />
      </template>
      <template v-else>
        <path d="M144 54L308 272" class="aux" />
        <path d="M50 222L190.8 116.4" fill="none" stroke="var(--c-hl)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />
        <path d="M181.2 123.6l7.2 9.6 9.6 -7.2" fill="none" stroke="var(--c-hl)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
        <VecArrow :x1="270" :y1="222" :x2="198" :y2="126" color="var(--c-force)" :w="3" :head="11" />
        <SvgTex :x="104" :y="150" t="*d*" anchor="middle" color="var(--c-hl)" :size="21" />
        <SvgTex :x="218" :y="113" t="**F**" color="var(--c-force)" />
        <SvgTex :x="125" :y="44" t="作用線" anchor="middle" color="var(--c-sub)" :size="16" />
        <path d="M270 222H392" class="aux" />
        <path :d="arcPath(270,222,44,0,126.87)" fill="none" stroke="var(--c-ink)" stroke-width="1.4" />
        <SvgTex :x="300" :y="170" t="*θ*" anchor="middle" />

      </template>
      <circle cx="270" cy="222" r="5" class="dot" />
    </template>
  </svg>
</template>
