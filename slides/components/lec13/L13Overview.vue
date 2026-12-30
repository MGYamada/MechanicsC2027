<!-- 第13回：一般化座標、経路の変分、循環座標 -->
<template>
  <LectureOverview :items="[['一般化座標', '角度で配置を表す'], ['作用の停留', '経路を少し変える'], ['保存量', '循環座標を探す']]">
    <template #fig1>
      <path d="M12 21H115" fill="none" stroke="var(--c-aux)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
      <path d="M49 21V110M27 104A86 86 0 0 0 119 71" class="aux" />
      <path d="M49 21L100.6 89.8" class="curve" />
      <path d="M49 60A39 39 0 0 0 72.4 52.2" fill="none" stroke="var(--c-hl)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
      <circle cx="49" cy="21" r="4" class="dot" />
      <circle cx="100.6" cy="89.8" r="7" fill="var(--slidev-theme-primary)" />
      <SvgTex :x="66" :y="77" t="*θ*" anchor="middle" :size="17" />
    </template>
    <template #fig2>
      <VecArrow :x1="13" :y1="104" :x2="128" :y2="104" :w="1.5" :head="8" />
      <VecArrow :x1="13" :y1="104" :x2="13" :y2="11" :w="1.5" :head="8" />
      <path d="M26 84Q66 90 109 35" fill="none" stroke="var(--c-aux)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
      <path d="M26 84Q56 14 109 35" fill="none" stroke="var(--c-hl)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
      <path d="M26 84Q59 48 109 35" fill="none" stroke="var(--slidev-theme-primary)" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round" />
      <circle cx="26" cy="84" r="4" class="dot" />
      <circle cx="109" cy="35" r="4" class="dot" />
    </template>
    <template #fig3>
      <ellipse cx="62" cy="60" rx="52" ry="39" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.6" />
      <VecArrow :x1="27.6" :y1="60" :x2="103.6" :y2="36.6" :w="2.2" :head="9" />
      <VecArrow :x1="103.6" :y1="36.6" :x2="67.6" :y2="0.6" color="var(--c-vel)" :head="10" />
      <circle cx="27.6" cy="60" r="4.5" fill="var(--c-hl)" />
      <circle cx="103.6" cy="36.6" r="5" fill="var(--slidev-theme-primary)" />
      <SvgTex :x="57" :y="78" t="*r*" anchor="middle" :size="16" />
    </template>
  </LectureOverview>
</template>
