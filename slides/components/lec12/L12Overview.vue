<!-- 第12回：加速する車内、回転する基底、見かけの力 -->
<template>
  <LectureOverview :items="[['並進する座標系', '電車の加速を考える'], ['回転する座標系', '基底も微分する'], ['見かけの力', '向きと大きさを調べる']]">
    <template #fig1>
      <rect x="4" y="38" width="96" height="60" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="24" cy="105" r="7" class="dot" />
      <circle cx="80" cy="105" r="7" class="dot" />
      <VecArrow :x1="41" :y1="21" :x2="121" :y2="21" color="var(--c-acc)" :w="3" :head="11" />
      <path d="M61 38L42 76" class="curve" />
      <circle cx="42" cy="76" r="7" fill="var(--slidev-theme-primary)" />
    </template>
    <template #fig2>
      <VecArrow :x1="58" :y1="90" :x2="124" :y2="90" color="var(--c-aux)" :w="1.7" :head="9" />
      <VecArrow :x1="58" :y1="90" :x2="58" :y2="13" color="var(--c-aux)" :w="1.7" :head="9" />
      <VecArrow :x1="58" :y1="90" :x2="110.8" :y2="50.4" color="var(--slidev-theme-primary)" :w="2.7" :head="10" />
      <VecArrow :x1="58" :y1="90" :x2="18.4" :y2="37.2" color="var(--slidev-theme-primary)" :w="2.7" :head="10" />
      <RotationArrow :x="58" :y="90" :r="42" :from="0" :to="33" />
      <circle cx="58" cy="90" r="4" class="dot" />
    </template>
    <template #fig3>
      <circle cx="58" cy="60" r="47" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.7" />
      <RotationArrow :x="58" :y="60" :r="34" :from="36" :to="190" />
      <circle cx="58" cy="60" r="4" class="dot" />
      <VecArrow :x1="80" :y1="60" :x2="126" :y2="60" color="var(--c-force)" :w="2.7" :head="10" />
      <VecArrow :x1="80" :y1="60" :x2="80" :y2="104" color="var(--c-force)" :w="2.7" :head="10" />
      <circle cx="80" cy="60" r="5" fill="var(--slidev-theme-primary)" />
    </template>
  </LectureOverview>
</template>
