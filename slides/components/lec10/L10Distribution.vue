<!-- 第10回：質量分布の違いと円板の微小な円環 -->
<script setup lang="ts">
defineProps<{ mode: 'weights' | 'ring' | 'gyration' | 'disk' | 'compare' | 'pull' }>()
</script>

<template>
  <svg viewBox="0 0 420 300" class="fig" role="img" aria-label="質量分布の違いと円板の微小な円環">
    <template v-if="mode === 'weights'">
      <g v-for="i in [1,2]" :key="i" :transform="'translate(210 '+(i*143-55)+')'">
        <line :x1="-78*i" :x2="78*i" stroke="var(--c-ink)" stroke-width="3" />
        <g v-for="j in [-1,1]" :key="j" :transform="'translate('+j*i*78+' 0)'">
          <circle cx="0" cy="0" r="15" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
          <SvgTex :x="0" :y="-28" t="*m*" anchor="middle" />
          <SvgTex :x="-j*i*39" :y="25" :t="i===1 ? '*a*' : '2*a*'" anchor="middle" />
        </g>
        <circle cx="0" cy="0" r="6" fill="var(--c-hl)" />
        <RotationArrow :x="0" :y="0" :r="44" :from="14" :to="166" />
      </g>
    </template>
    <template v-else-if="mode === 'compare'">
      <circle cx="101" cy="139" r="84" fill="none" stroke="var(--slidev-theme-primary)" stroke-width="7" />
      <circle cx="319" cy="139" r="84" fill="#dfe7f1" stroke="var(--slidev-theme-primary)" stroke-width="2.5" />
      <g v-for="x in [101,319]" :key="x" :transform="'translate('+x+' 139)'">
        <circle cx="0" cy="0" r="5" fill="var(--c-hl)" />
        <VecArrow :x1="4" :y1="0" :x2="81" :y2="0" :w="1.7" :head="11" />
        <SvgTex :x="42" :y="-10" t="*R*" anchor="middle" />
      </g>
      <SvgTex :x="101" :y="263" t="円環" anchor="middle" color="var(--slidev-theme-primary)" :size="17" />
      <SvgTex :x="319" :y="263" t="円板" anchor="middle" color="var(--slidev-theme-primary)" :size="17" />
    </template>
    <template v-else>
      <circle cx="189" cy="152" r="123" :fill="mode === 'disk' || mode === 'pull' ? 'var(--c-box-bg)' : 'none'" stroke="var(--slidev-theme-primary)" :stroke-width="mode === 'ring' ? 8 : 2" />
      <template v-if="mode === 'ring'">
        <VecArrow :x1="189" :y1="152" :x2="286.6" :y2="78.8" :w="2.6" :head="11" />
        <SvgTex :x="220" :y="100" t="*R*" anchor="middle" />
        <circle v-for="i in 16" :key="i" cx="312" cy="152" r="4" fill="white" :transform="'rotate(' + i*22.5 + ' 189 152)'" />
      </template>
      <template v-else-if="mode === 'gyration'">
        <circle cx="189" cy="152" r="86.974" class="aux" />
        <circle cx="189" cy="152" r="17" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
        <circle cx="312" cy="152" r="17" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
        <SvgTex :x="179" :y="118" t="*M*/2" anchor="middle" />
        <SvgTex :x="354" :y="157" t="*M*/2" anchor="middle" />
        <VecArrow :x1="189" :y1="152" :x2="119.42" :y2="204.18" color="var(--c-vel)" :head="11" />
        <SvgTex :x="163" :y="199" t="*k*" anchor="middle" color="var(--c-vel)" />
        <path d="M206 152H295" fill="none" stroke="var(--c-ink)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" />
        <SvgTex :x="250" :y="140" t="*R*" anchor="middle" />
      </template>
      <template v-else-if="mode === 'disk'">
        <circle cx="189" cy="152" r="80" fill="none" stroke="#f5c878" stroke-width="13" />
        <circle cx="189" cy="152" r="73.5" fill="none" stroke="var(--c-hl)" stroke-width="1.4" />
        <circle cx="189" cy="152" r="86.5" fill="none" stroke="var(--c-hl)" stroke-width="1.4" />
        <VecArrow :x1="189" :y1="152" :x2="262.5" :y2="152" :w="1.8" :head="9" />
        <SvgTex :x="228" :y="141" t="*s*" anchor="middle" />
        <VecArrow :x1="189" :y1="152" :x2="90.6" :y2="225.8" :w="1.8" :head="9" />
        <SvgTex :x="155" :y="206" t="*R*" anchor="middle" />
        <path d="M253 104L324 45H352" fill="none" stroke="var(--c-aux)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" />
        <SvgTex :x="355" :y="50" t="d*s*" />
      </template>
      <template v-else>
        <VecArrow :x1="189" :y1="152" :x2="312" :y2="152" :w="1.8" :head="11" />
        <SvgTex :x="247" :y="174" t="*R*" anchor="middle" />
        <VecArrow :x1="312" :y1="152" :x2="312" :y2="31" color="var(--c-force)" :w="3.2" :head="11" />
        <SvgTex :x="327" :y="48" t="**F**" color="var(--c-force)" />
        <RotationArrow :x="189" :y="152" :r="72" :from="13" :to="137" />
        <SvgTex :x="177" :y="126" t="*ω*" anchor="middle" color="var(--c-vel)" />
      </template>
      <circle v-if="mode !== 'gyration'" cx="189" cy="152" r="5" fill="var(--c-hl)" />
    </template>
  </svg>
</template>
