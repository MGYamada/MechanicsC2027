<!-- 第7回：中心力と角運動量が決める運動面 -->
<script setup lang="ts">
defineProps<{ mode: 'force' | 'plane' | 'radial' }>()
</script>

<template>
  <svg viewBox="0 0 420 296" class="fig" role="img" aria-label="中心力と角運動量が決める運動面">
    <template v-if="mode === 'force'">
      <g v-for="i in [0,1]" :key="i" :transform="'translate(0,'+i*139+')'">
        <path d="M88 80H402" class="aux" />
        <circle cx="99" cy="80" r="6" fill="var(--c-hl)" />
        <SvgTex :x="99" :y="108" t="O" anchor="middle" />
        <VecArrow :x1="99" :y1="58" :x2="260" :y2="58" :w="1.7" :head="9" />
        <SvgTex :x="179" :y="47" t="**r**" anchor="middle" />
        <VecArrow :x1="260" :y1="80" :x2="i ? 371 : 149" :y2="80" color="var(--c-force)" :w="3.3" />
        <circle cx="260" cy="80" r="6" class="dot" />
        <SvgTex :x="i ? 317 : 202" :y="111" t="**F**" color="var(--c-force)" anchor="middle" />
        <text x="12" y="86">{{ i ? '斥力' : '引力' }}</text>
      </g>
    </template>
    <template v-else-if="mode === 'radial'">
      <path d="M21 156H402" class="aux" />
      <circle cx="72" cy="156" r="7" fill="var(--c-hl)" />
      <SvgTex :x="72" :y="185" t="O" anchor="middle" />
      <VecArrow :x1="321" :y1="156" :x2="223" :y2="156" color="var(--c-force)" :w="3.4" :head="11" />
      <VecArrow :x1="321" :y1="129" :x2="261" :y2="129" color="var(--c-vel)" :w="3" :head="11" />
      <circle cx="321" cy="156" r="7" class="dot" />
      <SvgTex :x="292" :y="115" t="**v**" anchor="middle" color="var(--c-vel)" />
      <SvgTex :x="270" :y="184" t="**F**" anchor="middle" color="var(--c-force)" />
      <SvgTex :x="213" :y="240" t="中心へまっすぐ落下" anchor="middle" color="var(--c-sub)" :size="16" />
    </template>
    <template v-else>
      <path d="M20 261L107 120H408L321 261Z" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
      <ellipse cx="208" cy="192" rx="143" ry="51" fill="none" stroke="var(--c-aux)" stroke-width="2" />
      <VecArrow :x1="168" :y1="192" :x2="168" :y2="25" color="var(--slidev-theme-primary)" :w="3.2" :head="11" />
      <SvgTex :x="184" :y="38" t="**L**" color="var(--slidev-theme-primary)" :size="21" />
      <VecArrow :x1="168" :y1="192" :x2="339" :y2="171" :w="2.6" :head="11" />
      <SvgTex :x="255" :y="169" t="**r**" anchor="middle" />
      <circle cx="168" cy="192" r="5" fill="var(--c-hl)" />
      <SvgTex :x="166" :y="216" t="O" anchor="middle" />
      <circle cx="339" cy="171" r="6" class="dot" />
      <SvgTex :x="359" :y="162" t="P" anchor="middle" />
      <SvgTex :x="316" :y="102" t="運動面" anchor="middle" color="var(--slidev-theme-primary)" :size="17" />
    </template>
  </svg>
</template>
