<!-- 第12回：回転台上の相対速度と台の速度、円運動の加速度 -->
<script setup lang="ts">
defineProps<{ mode: 'velocity' | 'walk' | 'inward' }>()
</script>

<template>
  <svg viewBox="0 0 420 320" class="fig" role="img" aria-label="回転台上の相対速度と台の速度、円運動の加速度">
    <circle cx="167" cy="162" r="139" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.6" />
    <circle cx="167" cy="162" r="10" fill="white" stroke="var(--c-ink)" stroke-width="2" />
    <circle cx="167" cy="162" r="3" class="dot" />
    <SvgTex :x="147" :y="192" t="O" anchor="middle" />
    <RotationArrow :x="167" :y="162" :r="92" :from="72" :to="209" />
    <SvgTex :x="113" :y="128" t="Ω" anchor="middle" color="var(--c-vel)" />
    <path d="M178 162H269" class="aux" />
    <template v-if="mode === 'inward'">
      <circle cx="269" cy="162" r="6" class="dot" />
      <path d="M269 162V211H167V162" class="aux" />
      <VecArrow :x1="269" :y1="162" :x2="269" :y2="41" color="var(--c-vel)" :w="3.3" :head="11" />
      <VecArrow :x1="269" :y1="162" :x2="194" :y2="162" color="var(--c-acc)" :w="3.7" :head="11" />
      <SvgTex :x="287" :y="54" t="**v**" color="var(--c-vel)" />
      <SvgTex :x="232" :y="147" t="**a**" anchor="middle" color="var(--c-acc)" />
      <SvgTex :x="219" :y="233" t="*s*" anchor="middle" />
    </template>
    <template v-else>
      <VecArrow :x1="178" :y1="162" :x2="264" :y2="162" :w="1.8" :head="9" />
      <SvgTex :x="218" :y="184" t="**r**^{′}" anchor="middle" />
      <path d="M255 162V148H269" fill="none" stroke="var(--c-aux)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" />
      <VecArrow :x1="269" :y1="162" :x2="269" :y2="86" color="var(--c-hl)" :w="3" :head="11" />
      <template v-if="mode === 'velocity'">
        <VecArrow :x1="269" :y1="162" :x2="355" :y2="205" color="var(--c-vel)" :w="3.1" :head="11" />
        <VecArrow :x1="355" :y1="205" :x2="355" :y2="129" color="var(--c-hl)" :w="1.8" :head="9" dash="5 4" />
        <VecArrow :x1="269" :y1="86" :x2="355" :y2="129" color="var(--c-vel)" :w="1.8" :head="9" dash="5 4" />
        <VecArrow :x1="269" :y1="162" :x2="355" :y2="129" color="var(--slidev-theme-primary)" :w="3.3" :head="11" />
        <SvgTex :x="361" :y="130" t="**v**" color="var(--slidev-theme-primary)" />
        <SvgTex :x="360" :y="215" t="**v**^{′}" color="var(--c-vel)" />
        <SvgTex :x="254" :y="114" t="**Ω** × **r**^{′}" anchor="end" color="var(--c-hl)" />
      </template>
      <template v-else>
        <VecArrow :x1="269" :y1="162" :x2="373" :y2="162" color="var(--c-vel)" :w="3.1" :head="11" />
        <VecArrow :x1="373" :y1="162" :x2="373" :y2="86" color="var(--c-hl)" :w="1.8" :head="9" dash="5 4" />
        <VecArrow :x1="269" :y1="86" :x2="373" :y2="86" color="var(--c-vel)" :w="1.8" :head="9" dash="5 4" />
        <VecArrow :x1="269" :y1="162" :x2="373" :y2="86" color="var(--slidev-theme-primary)" :w="3.3" :head="11" />
        <SvgTex :x="341" :y="190" t="*u*" anchor="middle" color="var(--c-vel)" />
        <SvgTex :x="382" :y="87" t="**v**" color="var(--slidev-theme-primary)" />
        <SvgTex :x="254" :y="114" t="Ω*s*" anchor="end" color="var(--c-hl)" />
      </template>
      <circle cx="269" cy="162" r="6" class="dot" />
      <SvgTex :x="270" :y="190" t="P" anchor="middle" />
    </template>
  </svg>
</template>
