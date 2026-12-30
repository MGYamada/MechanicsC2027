<!-- 第11回：車輪の並進と回転、上端・重心・下端の速度 -->
<script setup lang="ts">
defineProps<{ mode: 'motion' | 'points' | 'energy' | 'contact' | 'cancel' | 'rolling' }>()
</script>

<template>
  <svg viewBox="0 0 420 298" class="fig" role="img" aria-label="車輪の並進と回転、上端・重心・下端の速度">
    <template v-if="mode === 'motion'">
      <Ground :x1="10" :x2="408" :y="228" />
      <circle cx="95" cy="158" r="70" class="aux" />
      <circle cx="314.9" cy="158" r="70" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="2" />
      <path d="M95 158V88M314.9 158V228" class="curve" />
      <path d="M95 158H314.9" class="aux" />
      <VecArrow :x1="155" :y1="158" :x2="249" :y2="158" color="var(--c-hl)" :w="3" :head="11" />
      <circle cx="95" cy="158" r="5" fill="var(--c-hl)" />
      <circle cx="314.9" cy="158" r="5" fill="var(--c-hl)" />
      <circle cx="95" cy="88" r="7" fill="var(--slidev-theme-primary)" />
      <circle cx="314.9" cy="228" r="7" fill="var(--slidev-theme-primary)" />
      <SvgTex :x="95" :y="66" t="印" anchor="middle" color="var(--slidev-theme-primary)" />
      <SvgTex :x="79" :y="174" t="G" anchor="middle" />
      <SvgTex :x="300" :y="178" t="G" anchor="middle" />
      <RotationArrow :x="314.9" :y="158" :r="88" :from="120" :to="-27" />
      <SvgTex :x="96" :y="268" t="初め" anchor="middle" color="var(--c-sub)" />
      <SvgTex :x="314" :y="268" t="半回転した後" anchor="middle" color="var(--c-sub)" />
    </template>
    <template v-else-if="mode === 'energy'">
      <g v-for="x in [97,312]" :key="x" :transform="'translate('+x+' 135)'">
        <circle cx="0" cy="0" r="81" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="2" />
        <VecArrow :x1="0" :y1="0" :x2="95" :y2="0" color="var(--c-vel)" :w="3" :head="11" />
        <circle cx="0" cy="0" r="5" fill="var(--c-hl)" />
        <SvgTex :x="43" :y="26" t="*V*" anchor="middle" color="var(--c-vel)" />
      </g>
      <RotationArrow :x="312" :y="135" :r="59" :from="164" :to="22" />
      <SvgTex :x="96" :y="255" t="並進のみ" anchor="middle" color="var(--c-sub)" />
      <SvgTex :x="312" :y="255" t="並進と回転" anchor="middle" color="var(--c-sub)" />
    </template>
    <template v-else>
      <Ground v-if="mode !== 'points'" :x1="18" :x2="396" :y="246" />
      <circle cx="179" cy="146" r="100" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="2" />
      <path d="M179 46V246" class="aux" />
      <RotationArrow :x="179" :y="146" :r="73" :from="164" :to="23" />
      <SvgTex :x="126" :y="125" t="*ω*" anchor="middle" color="var(--c-vel)" />
      <VecArrow :x1="179" :y1="146" :x2="271" :y2="146" color="var(--c-vel)" :w="3.1" :head="11" />
      <SvgTex :x="222" :y="132" t="*V*" anchor="middle" color="var(--c-vel)" />
      <circle cx="179" cy="146" r="5.5" fill="var(--c-hl)" />
      <SvgTex :x="160" :y="164" t="G" anchor="middle" />
      <template v-if="mode === 'points' || mode === 'rolling'">
        <VecArrow :x1="179" :y1="46" :x2="mode === 'points' ? 325 : 363" :y2="46" color="var(--c-vel)" :w="3.1" />
        <circle cx="179" cy="46" r="5" class="dot" />
        <SvgTex :x="159" :y="35" t="A" anchor="middle" />
        <template v-if="mode === 'points'">
          <VecArrow :x1="179" :y1="246" :x2="217" :y2="246" color="var(--c-vel)" :w="3.1" :head="11" />
          <SvgTex :x="158" :y="266" t="B" anchor="middle" />
        </template>
        <template v-else>
          <SvgTex :x="320" :y="32" t="2*V*" anchor="middle" color="var(--c-vel)" />
          <SvgTex :x="178" :y="284" t="C　速さ 0" anchor="middle" color="var(--slidev-theme-primary)" />
        </template>
      </template>
      <template v-else-if="mode === 'contact'">
        <VecArrow :x1="179" :y1="146" :x2="179" :y2="241" :w="1.9" :head="11" />
        <SvgTex :x="198" :y="201" t="*R*" anchor="middle" />
        <SvgTex :x="179" :y="284" t="C" anchor="middle" color="var(--slidev-theme-primary)" />
      </template>
      <template v-else>
        <VecArrow :x1="179" :y1="246" :x2="271" :y2="246" color="var(--c-vel)" :w="3.5" :head="11" />
        <VecArrow :x1="179" :y1="246" :x2="87" :y2="246" color="var(--slidev-theme-primary)" :w="3.5" :head="11" />
        <SvgTex :x="107" :y="284" t="*Rω*" anchor="middle" color="var(--slidev-theme-primary)" />
        <SvgTex :x="251" :y="284" t="*V*" anchor="middle" color="var(--c-vel)" />
        <SvgTex :x="179" :y="284" t="C" anchor="middle" />
      </template>
      <circle cx="179" cy="246" r="6" fill="var(--slidev-theme-primary)" />
    </template>
  </svg>
</template>
