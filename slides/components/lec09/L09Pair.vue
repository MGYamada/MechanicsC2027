<!-- 第9回：作用線が重なる2力と離れた2力の比較 -->
<script setup lang="ts">
defineProps<{ mode: 'central' | 'couple' }>()
</script>

<template>
  <svg viewBox="0 0 420 282" class="fig" role="img" aria-label="作用線が重なる2力と離れた2力の比較">
    <template v-if="mode === 'central'">
      <VecArrow :x1="58" :y1="243" :x2="126" :y2="105" :w="1.8" :head="11" />
      <VecArrow :x1="58" :y1="243" :x2="340" :y2="105" :w="1.8" :head="11" />
      <path d="M65 105H395" class="aux" />
      <VecArrow :x1="126" :y1="105" :x2="215" :y2="105" color="var(--c-force)" :w="3" :head="11" />
      <VecArrow :x1="340" :y1="105" :x2="251" :y2="105" color="var(--c-force)" :w="3" :head="11" />
      <SvgTex :x="172" :y="85" t="**F**_{ji}" anchor="middle" color="var(--c-force)" />
      <SvgTex :x="301" :y="85" t="**F**_{ij}" anchor="middle" color="var(--c-force)" />
      <circle cx="126" cy="105" r="7" class="dot" />
      <circle cx="340" cy="105" r="7" class="dot" />
      <SvgTex :x="115" :y="85" t="*j*" anchor="middle" />
      <SvgTex :x="349" :y="85" t="*i*" anchor="middle" />
      <VecArrow :x1="126" :y1="42" :x2="340" :y2="42" color="var(--slidev-theme-primary)" :w="2.2" :head="10" />
      <SvgTex :x="233" :y="29" t="**r**_{i} − **r**_{j}" anchor="middle" color="var(--slidev-theme-primary)" />
      <SvgTex :x="58" :y="267" t="O" anchor="middle" />
      <SvgTex :x="64" :y="167" t="**r**_{j}" anchor="middle" />
      <SvgTex :x="220" :y="197" t="**r**_{i}" anchor="middle" />
    </template>
    <template v-else>
      <path d="M38 62H385M38 220H385" class="aux" />
      <path d="M126 62L281 220" fill="none" stroke="var(--c-ink)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" />
      <VecArrow :x1="126" :y1="62" :x2="244" :y2="62" color="var(--c-force)" :w="3.3" :head="11" />
      <VecArrow :x1="281" :y1="220" :x2="163" :y2="220" color="var(--c-force)" :w="3.3" :head="11" />
      <SvgTex :x="185" :y="48" t="**F**" anchor="middle" color="var(--c-force)" />
      <SvgTex :x="216" :y="249" t="−**F**" anchor="middle" color="var(--c-force)" />
      <circle cx="126" cy="62" r="8" class="dot" />
      <circle cx="281" cy="220" r="8" class="dot" />
      <path d="M338 62H354M346 62V220M338 220H354" fill="none" stroke="var(--c-hl)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" />
      <SvgTex :x="367" :y="147" t="*d*" anchor="middle" color="var(--c-hl)" />
      <RotationArrow :x="203.5" :y="141" :r="49" :from="122" :to="-4" />
    </template>
  </svg>
</template>
