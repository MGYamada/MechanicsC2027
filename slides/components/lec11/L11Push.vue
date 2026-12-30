<!-- 第11回：同じ外力を重心を通る作用線とずらした作用線に加えた比較 -->
<script setup lang="ts">
defineProps<{ mode: 'translation' | 'turn' }>()
</script>

<template>
  <svg viewBox="0 0 420 330" class="fig" role="img" aria-label="同じ外力を重心を通る作用線とずらした作用線に加えた比較">
    <g v-for="i in [0,1]" :key="i" :transform="'translate(0 '+(82+i*166)+')'">
      <rect x="80" y="-57" width="212" height="114" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="1.8" />
      <g :transform="'translate(0 '+(-38*i)+')'">
        <path d="M42 0H393" class="aux" />
        <VecArrow :x1="292" :y1="0" :x2="391" :y2="0" color="var(--c-force)" :w="3" :head="11" />
        <circle cx="292" cy="0" r="4" class="dot" />
        <SvgTex :x="350" :y="-14" t="**F**" anchor="middle" color="var(--c-force)" />
      </g>
      <VecArrow :x1="186" :y1="0" :x2="253" :y2="0" color="var(--c-acc)" :w="3" :head="11" />
      <circle cx="186" cy="0" r="5" fill="var(--c-hl)" />
      <SvgTex :x="174" :y="23" t="G" anchor="middle" />
      <SvgTex :x="235" :y="26" t="**a**_{\rm G}" anchor="middle" color="var(--c-acc)" />
      <template v-if="i === 1">
        <path d="M115 -38H136M115 0H186M123 0V-38" fill="none" stroke="var(--c-aux)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
        <SvgTex :x="108" :y="-13" t="*d*" anchor="middle" />
        <RotationArrow v-if="mode === 'turn'" :x="186" :y="0" :r="75" :from="104" :to="26" />
      </template>
    </g>
  </svg>
</template>
