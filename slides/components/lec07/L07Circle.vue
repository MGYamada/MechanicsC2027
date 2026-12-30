<!-- 第7回：円軌道上の速度と引力、半径が異なる2つの円の比較 -->
<script setup lang="ts">
defineProps<{ compare?: boolean }>()
</script>

<template>
  <svg viewBox="0 0 420 308" class="fig" role="img" aria-label="円軌道上の速度と引力、半径が異なる2つの円の比較">
    <template v-if="compare">
      <circle cx="200" cy="154" r="128" fill="none" stroke="var(--c-aux)" stroke-width="1.8" />
      <circle cx="200" cy="154" r="32" fill="none" stroke="var(--c-aux)" stroke-width="1.8" />
      <VecArrow :x1="200" :y1="154" :x2="328" :y2="154" :w="2.6" :head="11" />
      <VecArrow :x1="200" :y1="154" :x2="168" :y2="154" :w="2.6" :head="11" />
      <VecArrow :x1="168" :y1="154" :x2="168" :y2="252" color="var(--c-vel)" :w="3" :head="11" />
      <VecArrow :x1="328" :y1="154" :x2="328" :y2="105" color="var(--c-vel)" :w="3" :head="11" />
      <SvgTex :x="135" :y="232" t="*v*_{1}" anchor="middle" color="var(--c-vel)" />
      <SvgTex :x="342" :y="110" t="*v*_{2}" color="var(--c-vel)" />
      <SvgTex :x="183" :y="144" t="*r*_{1}" anchor="middle" />
      <SvgTex :x="271" :y="144" t="*r*_{2}" anchor="middle" />
      <circle cx="168" cy="154" r="5" class="dot" />
      <circle cx="328" cy="154" r="5" class="dot" />
      <circle cx="200" cy="154" r="6" fill="var(--c-hl)" />
    </template>
    <template v-else>
      <circle cx="188" cy="163" r="114" fill="none" stroke="var(--c-aux)" stroke-width="2" />
      <path d="M188 163H302" class="aux" />
      <VecArrow :x1="302" :y1="163" :x2="302" :y2="41" color="var(--c-vel)" :w="3" :head="11" />
      <VecArrow :x1="302" :y1="163" :x2="222" :y2="163" color="var(--c-force)" :w="3" :head="11" />
      <circle cx="188" cy="163" r="7" fill="var(--c-hl)" />
      <circle cx="302" cy="163" r="6" class="dot" />
      <SvgTex :x="171" :y="182" t="O" anchor="middle" />
      <SvgTex :x="239" :y="187" t="*r*" anchor="middle" />
      <SvgTex :x="263" :y="150" t="**F**" anchor="middle" color="var(--c-force)" />
      <SvgTex :x="319" :y="61" t="**v**" color="var(--c-vel)" />
      <RotationArrow :x="188" :y="163" :r="68" :from="22" :to="110" />
    </template>
  </svg>
</template>
