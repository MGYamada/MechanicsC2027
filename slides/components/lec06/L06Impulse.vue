<!-- 第6回：力と時間のグラフにおける力積の面積 -->
<script setup lang="ts">
defineProps<{ mode: 'constant' | 'pulse' | 'catch' }>()
</script>

<template>
  <svg viewBox="0 0 420 274" class="fig" role="img" aria-label="力と時間のグラフにおける力積の面積">
    <template v-if="mode === 'catch'">
      <rect x="65" y="46" width="92" height="168" fill="#ffeed2" />
      <rect x="65" y="46" width="276" height="56" fill="#d7e8f9" />
      <path d="M65 214H157V46" fill="none" stroke="var(--c-hl)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" />
      <path d="M65 102H341V46" fill="none" stroke="var(--c-vel)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" />
      <VecArrow :x1="65" :y1="46" :x2="401" :y2="46" :w="1.7" :head="10" />
      <VecArrow :x1="65" :y1="237" :x2="65" :y2="9" :w="1.7" :head="10" />
      <SvgTex :x="55" :y="26" t="*F*_{x} (N)" anchor="end" :size="16" />
      <SvgTex :x="390" :y="72" t="*t* (s)" anchor="middle" :size="16" />
      <SvgTex :x="55" :y="51" t="0" anchor="end" :size="16" />
      <SvgTex :x="55" :y="108" t="−50" anchor="end" color="var(--c-vel)" :size="16" />
      <SvgTex :x="55" :y="220" t="−150" anchor="end" color="var(--c-hl)" :size="16" />
      <SvgTex :x="157" :y="33" t="0.020" anchor="middle" color="var(--c-hl)" :size="16" />
      <SvgTex :x="341" :y="33" t="0.060" anchor="middle" color="var(--c-vel)" :size="16" />
      <SvgTex :x="186" :y="159" t="どちらも同じ力積" color="var(--c-sub)" :size="16" />
      <SvgTex :x="208" :y="190" t="−3.0 N s" />
    </template>
    <template v-else>
      <VecArrow :x1="26" :y1="225" :x2="404" :y2="225" :w="1.7" :head="10" />
      <VecArrow :x1="48" :y1="240" :x2="48" :y2="16" :w="1.7" :head="10" />
      <SvgTex :x="25" :y="31" t="*F*_{x}" anchor="middle" />
      <SvgTex :x="394" :y="248" t="*t*" anchor="middle" />
      <SvgTex :x="33" :y="245" t="0" anchor="middle" :size="16" />
      <SvgTex :x="92" :y="251" t="*t*_{1}" anchor="middle" />
      <SvgTex :x="344" :y="251" t="*t*_{2}" anchor="middle" />
      <template v-if="mode === 'constant'">
        <rect x="92" y="80" width="252" height="145" fill="#dff4eb" stroke="var(--c-force)" stroke-width="2.5" />
        <path d="M48 80H92" class="aux" />
        <SvgTex :x="39" :y="85" t="*F*_{x}" anchor="end" color="var(--c-force)" />
        <SvgTex :x="218" :y="159" t="*F*_{x} Δ*t*" anchor="middle" color="var(--c-force)" :size="21" />
      </template>
      <template v-else>
        <path d="M92 225C155 225 139 36 204 36S260 225 344 225Z" fill="#dff4eb" stroke="var(--c-force)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" />
        <SvgTex :x="208" :y="173" t="*J*_{x}" anchor="middle" color="var(--c-force)" :size="22" />
      </template>
    </template>
  </svg>
</template>
