<!-- 第8回：質点の位置と重心から測った相対位置 -->
<script setup lang="ts">
defineProps<{ mode: 'points' | 'balance' | 'example' | 'triangle' | 'relative' }>()
</script>

<template>
  <svg viewBox="0 0 420 287" class="fig" role="img" aria-label="質点の位置と重心から測った相対位置">
    <template v-if="mode === 'triangle'">
      <VecArrow :x1="42" :y1="240" :x2="399" :y2="240" :w="1.6" :head="10" />
      <VecArrow :x1="60" :y1="256" :x2="60" :y2="20" :w="1.6" :head="10" />
      <path d="M60 240V90L360 240Z" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
      <path d="M60 240L210 165M60 90L210 240M360 240L60 165" fill="none" stroke="var(--c-aux)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" />
      <path d="M60 190H160V240" class="aux" />
      <circle cx="60" cy="90" r="6" class="dot" />
      <circle cx="60" cy="240" r="6" class="dot" />
      <circle cx="360" cy="240" r="6" class="dot" />
      <circle cx="160" cy="190" r="6" fill="var(--c-hl)" />
      <SvgTex :x="44" :y="260" t="O" anchor="middle" />
      <SvgTex :x="397" :y="265" t="*x*" anchor="middle" />
      <SvgTex :x="36" :y="36" t="*y*" anchor="middle" />
      <SvgTex :x="360" :y="266" t="6" anchor="middle" />
      <SvgTex :x="160" :y="266" t="2" anchor="middle" />
      <SvgTex :x="39" :y="96" t="3" anchor="middle" />
      <SvgTex :x="39" :y="196" t="1" anchor="middle" />
      <SvgTex :x="164" :y="165" t="G" anchor="middle" color="var(--slidev-theme-primary)" />
    </template>
    <template v-else-if="mode === 'points' || mode === 'relative'">
      <path d="M109 164L304 55L338 198Z" class="aux" />
      <template v-if="mode === 'points'">
        <VecArrow :x1="45" :y1="247" :x2="109" :y2="164" :w="1.7" :head="11" />
        <VecArrow :x1="45" :y1="247" :x2="304" :y2="55" :w="1.7" :head="11" />
        <VecArrow :x1="45" :y1="247" :x2="338" :y2="198" :w="1.7" :head="11" />
        <VecArrow :x1="45" :y1="247" :x2="250.33" :y2="139" color="var(--c-hl)" :w="3" :head="11" />
        <SvgTex :x="48" :y="204" t="**r**_{1}" anchor="middle" />
        <SvgTex :x="164" :y="110" t="**r**_{2}" anchor="middle" />
        <SvgTex :x="232" :y="242" t="**r**_{3}" anchor="middle" />
        <SvgTex :x="186" :y="200" t="**r**_{\rm G}" anchor="middle" color="var(--c-hl)" />
      </template>
      <template v-else>
        <VecArrow :x1="45" :y1="247" :x2="304" :y2="55" :w="2.2" :head="11" />
        <VecArrow :x1="45" :y1="247" :x2="250.33" :y2="139" color="var(--c-hl)" :w="3" :head="11" />
        <VecArrow :x1="250.33" :y1="139" :x2="304" :y2="55" color="var(--c-vel)" :w="3" :head="11" />
        <SvgTex :x="164" :y="110" t="**r**_{2}" anchor="middle" />
        <SvgTex :x="186" :y="200" t="**r**_{\rm G}" anchor="middle" color="var(--c-hl)" />
        <SvgTex :x="289" :y="115" t="**ρ**_{2}" color="var(--c-vel)" />
      </template>
      <circle cx="109" cy="164" r="7" class="dot" />
      <circle cx="304" cy="55" r="7" class="dot" />
      <circle cx="338" cy="198" r="7" class="dot" />
      <circle cx="45" cy="247" r="4" class="dot" />
      <circle cx="250.33" cy="139" r="6" fill="var(--c-hl)" />
      <SvgTex :x="33" :y="270" t="O" anchor="middle" />
      <SvgTex :x="91" :y="151" t="*m*_{1}" anchor="middle" />
      <SvgTex :x="305" :y="34" t="*m*_{2}" anchor="middle" />
      <SvgTex :x="354" :y="202" t="*m*_{3}" />
      <SvgTex :x="243" :y="164" t="G" anchor="middle" color="var(--slidev-theme-primary)" />
    </template>
    <template v-else>
      <path d="M58 134H358" fill="none" stroke="var(--c-ink)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" />
      <circle cx="58" cy="134" r="16" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="358" cy="134" r="23" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="258" cy="134" r="6" fill="var(--c-hl)" />
      <path d="M58 172V188M58 180H358M258 172V188M358 172V188" fill="none" stroke="var(--c-aux)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" />
      <SvgTex :x="258" :y="111" t="G" anchor="middle" color="var(--slidev-theme-primary)" />
      <template v-if="mode === 'balance'">
        <SvgTex :x="58" :y="98" t="*m*_{1}" anchor="middle" />
        <SvgTex :x="358" :y="98" t="*m*_{2}" anchor="middle" />
        <SvgTex :x="156" :y="209" t="*d*_{1}" anchor="middle" />
        <SvgTex :x="308" :y="209" t="*d*_{2}" anchor="middle" />
        <SvgTex :x="205" :y="44" t="*m*_{2} = 2*m*_{1} の場合" anchor="middle" color="var(--c-sub)" :size="16" />
      </template>
      <template v-else>
        <SvgTex :x="58" :y="99" t="1 kg" anchor="middle" />
        <SvgTex :x="358" :y="99" t="2 kg" anchor="middle" />
        <SvgTex :x="159" :y="207" t="2 m" anchor="middle" />
        <SvgTex :x="308" :y="207" t="1 m" anchor="middle" />
        <VecArrow :x1="32" :y1="236" :x2="400" :y2="236" :w="1.6" :head="9" />
        <path d="M58 230V242M158 230V242M258 230V242M358 230V242" fill="none" stroke="var(--c-ink)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" />
        <SvgTex :x="58" :y="261" t="0" anchor="middle" />
        <SvgTex :x="158" :y="261" t="1" anchor="middle" />
        <SvgTex :x="258" :y="261" t="2" anchor="middle" />
        <SvgTex :x="358" :y="261" t="3" anchor="middle" />
        <SvgTex :x="395" :y="261" t="*x* (m)" anchor="middle" :size="16" />
      </template>
    </template>
  </svg>
</template>
