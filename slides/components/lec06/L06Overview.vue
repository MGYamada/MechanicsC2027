<!-- 第6回：運動量、外積、角運動量 -->
<template>
  <LectureOverview :items="[['運動量', '力積でどう変わるか'], ['外積', '面積と向きを表す'], ['角運動量', 'どの点のまわりか']]">
    <template #fig1>
      <circle cx="20" cy="65" r="12" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <VecArrow :x1="33" :y1="65" :x2="114" :y2="65" color="var(--c-vel)" :w="3" :head="11" />
      <SvgTex :x="76" :y="52" t="**p**" anchor="middle" color="var(--c-vel)" />
    </template>
    <template #fig2>
      <path d="M10 93L41 30H120L89 93Z" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
      <VecArrow :x1="10" :y1="93" :x2="89" :y2="93" :w="2.6" :head="11" />
      <VecArrow :x1="10" :y1="93" :x2="41" :y2="30" color="var(--c-vel)" :w="2.6" :head="11" />
      <circle cx="67" cy="61" r="10" fill="white" stroke="var(--slidev-theme-primary)" stroke-width="2" />
      <circle cx="67" cy="61" r="3" fill="var(--slidev-theme-primary)" />
    </template>
    <template #fig3>
      <circle cx="59" cy="67" r="43" fill="none" stroke="var(--c-aux)" stroke-width="1.6" />
      <VecArrow :x1="59" :y1="67" :x2="102" :y2="67" :w="2.6" :head="11" />
      <VecArrow :x1="102" :y1="67" :x2="102" :y2="12" color="var(--c-vel)" :w="2.6" :head="11" />
      <circle cx="59" cy="67" r="3" class="dot" />
      <circle cx="102" cy="67" r="5" class="dot" />
      <SvgTex :x="48" :y="84" t="O" anchor="middle" :size="16" />
    </template>
  </LectureOverview>
</template>
