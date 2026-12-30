<!-- 第8回：衝突前後の台車を実験室系と重心系で比べる -->
<script setup lang="ts">
defineProps<{ mode: 'lab' | 'join' | 'com' | 'impulse' }>()
</script>

<template>
  <svg viewBox="0 0 420 294" class="fig" role="img" aria-label="衝突前後の台車を実験室系と重心系で比べる">
    <g v-for="j in [0, 1]" :key="j" :transform="'translate(0,' + j * 147 + ')'">
      <Ground :x1="20" :x2="393" :y="123" />
      <g v-for="i in [0, 1]" :key="i" :transform="'translate(' + (j && (mode === 'join' || mode === 'com') ? (mode === 'com' ? 173.33 : 177) + i*70 : 78 + i*213) + ' 83)'">
        <rect :x="i ? -40 : -30" y="-18" :width="i ? 80 : 60" height="40" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
        <circle cx="-18" cy="31" r="8" class="dot" />
        <circle cx="18" cy="31" r="8" class="dot" />
        <SvgTex :x="0" :y="8" :t="(i+1)+' kg'" anchor="middle" :size="16" />
      </g>
    </g>
    <template v-if="mode === 'com'">
      <VecArrow :x1="78" :y1="55" :x2="150" :y2="55" color="var(--c-vel)" :w="3" :head="11" />
      <VecArrow :x1="291" :y1="55" :x2="255" :y2="55" color="var(--c-vel)" :w="3" :head="11" />
      <SvgTex :x="121" :y="40" t="+2 m/s" anchor="middle" color="var(--c-vel)" />
      <SvgTex :x="270" :y="40" t="−1 m/s" anchor="middle" color="var(--c-vel)" />
      <SvgTex :x="212" :y="195" t="連結後は静止" anchor="middle" color="var(--slidev-theme-primary)" :size="17" />
    </template>
    <template v-else-if="mode === 'impulse'">
      <VecArrow :x1="78" :y1="55" :x2="214" :y2="55" color="var(--c-vel)" :w="3" :head="11" />
      <VecArrow :x1="291" :y1="55" :x2="325" :y2="55" color="var(--c-vel)" :w="3" :head="11" />
      <SvgTex :x="146" :y="39" t="4 m/s" anchor="middle" color="var(--c-vel)" />
      <SvgTex :x="308" :y="39" t="1 m/s" anchor="middle" color="var(--c-vel)" />
      <VecArrow :x1="132" :y1="199" :x2="36" :y2="199" color="var(--c-force)" :w="3" :head="11" />
      <VecArrow :x1="241" :y1="199" :x2="337" :y2="199" color="var(--c-force)" :w="3" :head="11" />
      <SvgTex :x="84" :y="183" t="−2 N s" anchor="middle" color="var(--c-force)" />
      <SvgTex :x="289" :y="183" t="+2 N s" anchor="middle" color="var(--c-force)" />
    </template>
    <template v-else>
      <VecArrow :x1="78" :y1="55" :x2="214" :y2="55" color="var(--c-vel)" :w="3" :head="11" />
      <VecArrow :x1="291" :y1="55" :x2="325" :y2="55" color="var(--c-vel)" :w="3" :head="11" />
      <SvgTex :x="146" :y="39" t="4 m/s" anchor="middle" color="var(--c-vel)" />
      <SvgTex :x="308" :y="39" t="1 m/s" anchor="middle" color="var(--c-vel)" />
      <template v-if="mode === 'join'">
        <VecArrow :x1="207" :y1="198" :x2="275" :y2="198" color="var(--c-vel)" :w="3" :head="11" />
        <SvgTex :x="235" :y="182" t="2 m/s" anchor="middle" color="var(--c-vel)" />
      </template>
      <template v-else>
        <circle cx="220" cy="202" r="6" fill="var(--c-hl)" />
        <VecArrow :x1="220" :y1="202" :x2="288" :y2="202" color="var(--c-hl)" :w="3" :head="11" />
        <SvgTex :x="200" :y="208" t="G" anchor="middle" color="var(--slidev-theme-primary)" />
        <SvgTex :x="245" :y="176" t="重心速度  2 m/s" anchor="middle" color="var(--slidev-theme-primary)" />
      </template>
    </template>
  </svg>
</template>
