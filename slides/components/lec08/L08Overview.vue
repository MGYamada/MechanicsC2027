<!-- 第8回：系の境界、重心、重心系 -->
<template>
  <LectureOverview :items="[['質点系', '内力と外力を分ける'], ['重心', '全質量を代表する点'], ['重心系', '全運動量はゼロ']]">
    <template #fig1>
      <ellipse cx="75" cy="61" rx="49" ry="33" class="aux" />
      <VecArrow :x1="6" :y1="61" :x2="50" :y2="61" color="var(--c-force)" :w="2.6" :head="11" />
      <circle cx="51" cy="61" r="7" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="98" cy="61" r="9" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <VecArrow :x1="58" :y1="61" :x2="74" :y2="61" color="var(--c-hl)" :w="2.3" :head="7" />
      <VecArrow :x1="90" :y1="61" :x2="74" :y2="61" color="var(--c-hl)" :w="2.3" :head="7" />
    </template>
    <template #fig2>
      <path d="M12 64H112" fill="none" stroke="var(--c-aux)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
      <circle cx="12" cy="64" r="8" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="112" cy="64" r="14" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="79" cy="64" r="5" fill="var(--c-hl)" />
      <SvgTex :x="79" :y="49" t="G" anchor="middle" color="var(--slidev-theme-primary)" />
    </template>
    <template #fig3>
      <circle cx="18" cy="64" r="8" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="112" cy="64" r="12" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <VecArrow :x1="28" :y1="64" :x2="60" :y2="64" color="var(--c-vel)" :w="2.6" :head="11" />
      <VecArrow :x1="99" :y1="64" :x2="67" :y2="64" color="var(--c-vel)" :w="2.6" :head="11" />
      <SvgTex :x="45" :y="52" t="**p**_{1}′" anchor="middle" color="var(--c-vel)" :size="16" />
      <SvgTex :x="85" :y="52" t="**p**_{2}′" anchor="middle" color="var(--c-vel)" :size="16" />
    </template>
  </LectureOverview>
</template>
