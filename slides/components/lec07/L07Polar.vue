<!-- 第7回：極座標の基底と動径方向、角度方向への分解 -->
<script setup lang="ts">
import { arcPath } from '../../utils/plot'

defineProps<{ mode: 'position' | 'basis' | 'velocity' | 'angular' | 'work' }>()
</script>

<template>
  <svg viewBox="0 0 420 325" class="fig" role="img" aria-label="極座標の基底と動径方向、角度方向への分解">
    <VecArrow :x1="40" :y1="272" :x2="400" :y2="272" :w="1.7" :head="10" />
    <VecArrow :x1="60" :y1="294" :x2="60" :y2="15" :w="1.7" :head="10" />
    <SvgTex :x="399" :y="293" t="*x*" anchor="middle" />
    <SvgTex :x="38" :y="29" t="*y*" anchor="middle" />
    <SvgTex :x="43" :y="294" t="O" anchor="middle" />
    <path :d="arcPath(60,272,200,0,90)" class="aux" />
    <path :d="arcPath(60,272,50,0,36.87)" stroke="var(--c-ink)" fill="none" stroke-width="1.5" />
    <SvgTex :x="124" :y="258" t="*θ*" anchor="middle" />
    <VecArrow v-if="mode !== 'work'" :x1="60" :y1="272" :x2="220" :y2="152" />
    <path v-else class="aux" d="M60 272L220 152" />
    <SvgTex :x="123" :y="200" t="**r**" anchor="middle" />
    <template v-if="mode === 'position'">
      <path d="M60 152H220V272" class="aux" />
      <SvgTex :x="220" :y="298" t="*r* cos *θ*" anchor="middle" />
      <SvgTex :x="52" :y="158" t="*y*" anchor="end" :size="16" />
      <SvgTex :x="232" :y="157" t="P" />
      <SvgTex :x="288" :y="219" t="*r* sin *θ*" />
    </template>
    <template v-else-if="mode === 'basis'">
      <VecArrow :x1="220" :y1="152" :x2="300" :y2="92" color="var(--slidev-theme-primary)" :w="3" :head="11" />
      <VecArrow :x1="220" :y1="152" :x2="160" :y2="72" color="var(--slidev-theme-primary)" :w="3" :head="11" />
      <SvgTex :x="310" :y="96" t="**e**_{r}" color="var(--slidev-theme-primary)" />
      <SvgTex :x="151" :y="55" t="**e**_{θ}" anchor="middle" color="var(--slidev-theme-primary)" />
      <path d="M232 143l-9 -12 -12 9" fill="none" stroke="var(--c-aux)" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" />
    </template>
    <template v-else-if="mode === 'work'">
      <VecArrow :x1="220" :y1="152" :x2="300" :y2="92" :w="2" :head="10" dash="5 4" />
      <VecArrow :x1="220" :y1="152" :x2="156" :y2="200" color="var(--c-force)" :w="3" :head="11" />
      <VecArrow :x1="220" :y1="152" :x2="252" :y2="28" color="var(--c-vel)" :w="3" :head="11" />
      <path d="M252 28L300 92" class="aux" />
      <SvgTex :x="268" :y="141" t="d*r*" anchor="middle" />
      <SvgTex :x="269" :y="36" t="d**r**" color="var(--c-vel)" />
      <SvgTex :x="185" :y="214" t="**F**" color="var(--c-force)" />
    </template>
    <template v-else>
      <path d="M300 92L252 28L172 88" class="aux" />
      <VecArrow :x1="220" :y1="152" :x2="300" :y2="92" color="var(--c-vel)" :w="2" :head="10" dash="5 4" />
      <VecArrow :x1="220" :y1="152" :x2="172" :y2="88" color="var(--c-vel)" :w="2" :head="10" dash="5 4" />
      <VecArrow :x1="220" :y1="152" :x2="252" :y2="28" color="var(--c-vel)" :w="3.3" :head="11" />
      <SvgTex :x="269" :y="36" :t="mode === 'angular' ? '**p**' : '**v**'" color="var(--c-vel)" />
      <template v-if="mode === 'velocity'">
        <SvgTex :x="299" :y="121" t="*v*_{r}" anchor="middle" color="var(--c-vel)" />
        <SvgTex :x="174" :y="116" t="*v*_{θ}" anchor="end" color="var(--c-vel)" />
      </template>
      <template v-else>
        <SvgTex :x="151" :y="69" t="*mv*_{θ}" anchor="middle" color="var(--slidev-theme-primary)" />
        <VecArrow :x1="220" :y1="152" :x2="172" :y2="88" color="var(--slidev-theme-primary)" :w="3" :head="11" />
      </template>
    </template>
    <circle cx="220" cy="152" r="5" class="dot" />
  </svg>
</template>
