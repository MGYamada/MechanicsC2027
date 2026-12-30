<!-- 第9回：重心の並進、相対運動、二体問題 -->
<template>
  <LectureOverview :items="[['重心の並進', '共通の速度を取り出す'], ['相対運動', '重心のまわりを見る'], ['二体問題', '加速度の差を求める']]">
    <template #fig1>
      <g v-for="i in [0,1]" :key="i" :transform="'translate('+i*18+' '+i*50+')'">
        <VecArrow :x1="25" :y1="40" :x2="100" :y2="40" color="var(--c-vel)" :w="2.6" :head="11" />
        <circle cx="25" cy="40" r="7" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      </g>
    </template>
    <template #fig2>
      <circle cx="59" cy="62" r="38" fill="none" stroke="var(--c-aux)" stroke-width="1.4" />
      <circle cx="59" cy="62" r="4" fill="var(--c-hl)" />
      <VecArrow :x1="21" :y1="62" :x2="21" :y2="109" color="var(--c-vel)" :w="2.6" :head="11" />
      <VecArrow :x1="97" :y1="62" :x2="97" :y2="15" color="var(--c-vel)" :w="2.6" :head="11" />
      <circle cx="21" cy="62" r="6" class="dot" />
      <circle cx="97" cy="62" r="6" class="dot" />
    </template>
    <template #fig3>
      <path d="M17 63H108" class="aux" />
      <VecArrow :x1="17" :y1="63" :x2="55" :y2="63" color="var(--c-force)" :w="2.6" :head="11" />
      <VecArrow :x1="108" :y1="63" :x2="70" :y2="63" color="var(--c-force)" :w="2.6" :head="11" />
      <circle cx="17" cy="63" r="10" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="108" cy="63" r="7" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <SvgTex :x="17" :y="41" t="*m*_{2}" anchor="middle" />
      <SvgTex :x="108" :y="41" t="*m*_{1}" anchor="middle" />
    </template>
  </LectureOverview>
</template>
