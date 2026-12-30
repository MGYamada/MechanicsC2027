<!-- 第11回：剛体の平面運動、つり合い、転がり -->
<template>
  <LectureOverview :items="[['並進と回転', '重心と姿勢を追う'], ['つり合い', '支点に働く力を求める'], ['滑らない条件', '接触点の速度を見る']]">
    <template #fig1>
      <rect x="9" y="39" width="92" height="48" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="2" />
      <VecArrow :x1="55" :y1="63" :x2="124" :y2="63" color="var(--c-vel)" :w="3" :head="11" />
      <circle cx="55" cy="63" r="5" fill="var(--c-hl)" />
      <RotationArrow :x="55" :y="63" :r="40" :from="143" :to="31" />
    </template>
    <template #fig2>
      <rect x="12" y="68" width="106" height="10" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <VecArrow :x1="20" :y1="68" :x2="20" :y2="24" color="var(--c-force)" :w="2.3" :head="9" />
      <VecArrow :x1="110" :y1="68" :x2="110" :y2="46" color="var(--c-force)" :w="2.3" :head="9" />
      <VecArrow :x1="50" :y1="68" :x2="50" :y2="112" color="var(--c-force)" :w="2.3" :head="9" />
      <circle cx="50" cy="68" r="4" class="dot" />
    </template>
    <template #fig3>
      <Ground :x1="5" :x2="125" :y="102" />
      <circle cx="53" cy="60" r="42" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="2" />
      <VecArrow :x1="53" :y1="60" :x2="112" :y2="60" color="var(--c-vel)" :w="3" :head="11" />
      <RotationArrow :x="53" :y="60" :r="31" :from="152" :to="22" />
      <circle cx="53" cy="60" r="4" fill="var(--c-hl)" />
      <circle cx="53" cy="102" r="5" fill="var(--slidev-theme-primary)" />
    </template>
  </LectureOverview>
</template>
