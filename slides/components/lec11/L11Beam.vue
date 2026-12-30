<!-- 第11回：一点に荷重を受ける軽い棒と支点からの抗力 -->
<script setup lang="ts">
defineProps<{ solved?: boolean }>()
</script>

<template>
  <svg viewBox="0 0 420 281" class="fig" role="img" aria-label="一点に荷重を受ける軽い棒と支点からの抗力">
    <path d="M60 176L44 200H76ZM360 176L344 200H376Z" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
    <Ground :x1="31" :x2="92" :y="200" />
    <Ground :x1="331" :x2="392" :y="200" />
    <rect x="46" y="161" width="328" height="15" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
    <rect x="132" y="123" width="56" height="37" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="2" />
    <VecArrow :x1="160" :y1="145" :x2="160" :y2="265" color="var(--c-force)" :w="3.2" :head="11" />
    <SvgTex :x="184" :y="248" t="*W*" anchor="middle" color="var(--c-force)" />
    <circle cx="160" cy="145" r="4" class="dot" />
    <VecArrow :x1="60" :y1="168" :x2="60" :y2="88" color="var(--c-force)" :w="3" :head="11" />
    <VecArrow :x1="360" :y1="168" :x2="360" :y2="solved ? 128 : 88" color="var(--c-force)" :w="3" />
    <circle cx="60" cy="168" r="4" class="dot" />
    <circle cx="360" cy="168" r="4" class="dot" />
    <SvgTex :x="31" :y="175" t="A" anchor="middle" />
    <SvgTex :x="390" :y="175" t="B" anchor="middle" />
    <SvgTex :x="86" :y="109" t="*F*_{\rm A}" anchor="middle" color="var(--c-force)" />
    <SvgTex :x="334" :y="solved ? 143 : 109" t="*F*_{\rm B}" anchor="middle" color="var(--c-force)" />
    <path d="M60 24V69M160 49V100M360 24V68M60 32H360M60 58H160" fill="none" stroke="var(--c-aux)" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" />
    <SvgTex :x="210" :y="23" t="*ℓ*" anchor="middle" />
    <SvgTex :x="110" :y="79" t="*a*" anchor="middle" />
    <template v-if="solved">
      <SvgTex :x="72" :y="249" t="2*W*/3" anchor="middle" color="var(--c-sub)" />
      <SvgTex :x="354" :y="249" t="*W*/3" anchor="middle" color="var(--c-sub)" />
    </template>
  </svg>
</template>
