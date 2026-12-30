<!-- 第10回：三角形の辺の長さを保つ剛体の移動と回転 -->
<script setup lang="ts">
defineProps<{ mode: 'rigid' | 'orientation' }>()
</script>

<template>
  <svg viewBox="0 0 420 299" class="fig" role="img" aria-label="三角形の辺の長さを保つ剛体の移動と回転">
    <template v-if="mode === 'rigid'">
      <g v-for="i in [0,1]" :key="i" :transform="i ? 'translate(310 103) rotate(39)' : 'translate(95 190)'">
        <path d="M-63 46L-13 -76L76 30Z" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
        <circle cx="-63" cy="46" r="6" fill="var(--slidev-theme-primary)" />
        <circle cx="-13" cy="-76" r="6" fill="var(--slidev-theme-primary)" />
        <circle cx="76" cy="30" r="6" fill="var(--slidev-theme-primary)" />
      </g>
      <VecArrow :x1="148" :y1="128" :x2="215" :y2="93" color="var(--c-hl)" :w="2.7" :head="11" />
      <SvgTex :x="91" :y="270" t="移動前" anchor="middle" color="var(--c-sub)" />
      <SvgTex :x="305" :y="216" t="移動後" anchor="middle" color="var(--c-sub)" />
    </template>
    <template v-else>
      <g transform="translate(204 150)">
        <path d="M-102 80L-20 -120L122 40Z" class="aux" />
        <g transform="rotate(-53)">
          <path d="M-102 80L-20 -120L122 40Z" fill="var(--c-box-bg)" stroke="var(--slidev-theme-primary)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
          <circle cx="-102" cy="80" r="5" fill="var(--slidev-theme-primary)" />
          <circle cx="-20" cy="-120" r="5" fill="var(--slidev-theme-primary)" />
          <circle cx="122" cy="40" r="5" fill="var(--slidev-theme-primary)" />
        </g>
        <circle cx="0" cy="0" r="6" fill="var(--c-hl)" />
        <SvgTex :x="0" :y="27" t="G" anchor="middle" />
        <RotationArrow :x="0" :y="0" :r="145" :from="-16" :to="29" />
      </g>
    </template>
  </svg>
</template>
