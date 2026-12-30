<!-- 第10回：固定軸回転、質量分布、平行軸 -->
<template>
  <LectureOverview :items="[['固定軸回転', '角度を1つ指定する'], ['慣性モーメント', '質量分布で変わる'], ['平行軸の定理', '軸の位置を変える']]">
    <template #fig1>
      <circle cx="60" cy="62" r="48" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="1.7" />
      <path d="M60 62H108" class="aux" />
      <path d="M60 62L93.9 28.1" class="curve" />
      <circle cx="60" cy="62" r="5" class="dot" />
      <circle cx="93.9" cy="28.1" r="5" fill="var(--slidev-theme-primary)" />
      <RotationArrow :x="60" :y="62" :r="32" :from="0" :to="43" />
    </template>
    <template #fig2>
      <path d="M10 61H120" class="curve" />
      <circle cx="10" cy="61" r="8" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="120" cy="61" r="8" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="65" cy="61" r="5" fill="var(--c-hl)" />
      <RotationArrow :x="65" :y="61" :r="31" :from="12" :to="162" />
    </template>
    <template #fig3>
      <rect x="11" y="49" width="110" height="26" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="11" cy="62" r="5" fill="var(--slidev-theme-primary)" />
      <circle cx="66" cy="62" r="5" fill="var(--c-hl)" />
      <path d="M11 86V98M11 92H66M66 86V98" fill="none" stroke="var(--c-aux)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
      <SvgTex :x="39" :y="112" t="*d*" anchor="middle" :size="16" />
    </template>
  </LectureOverview>
</template>
