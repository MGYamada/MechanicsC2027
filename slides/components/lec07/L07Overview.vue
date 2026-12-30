<!-- 第7回：中心力と面積速度と動径の範囲 -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const well = fnPath(x => 1 / x ** 2 - 2 / x, 0.44, 3.8, x => 6 + x * 29, y => 55 - 41 * y)
</script>

<template>
  <LectureOverview :items="[['中心力', '作用線は中心を通る'], ['面積速度', '等しい時間に同じ面積'], ['有効ポテンシャル', '動ける範囲を読む']]">
    <template #fig1>
      <circle cx="62" cy="63" r="44" fill="none" stroke="var(--c-aux)" stroke-width="1.5" />
      <g v-for="a in [0,120,240]" :key="a" :transform="'rotate('+a+' 62 63)'">
        <VecArrow :x1="106" :y1="63" :x2="74" :y2="63" color="var(--c-force)" :w="2.5" :head="9" />
        <circle cx="106" cy="63" r="4" class="dot" />
      </g>
      <circle cx="62" cy="63" r="4" fill="var(--c-hl)" />
    </template>
    <template #fig2>
      <ellipse cx="64" cy="61" rx="58" ry="42" fill="none" stroke="var(--c-ink)" stroke-width="1.8" />
      <path d="M104 61L7 52A58 42 0 0 0 7 70Z" fill="#cae2fa" stroke="var(--c-vel)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" />
      <circle cx="104" cy="61" r="5" fill="var(--c-hl)" />
    </template>
    <template #fig3>
      <VecArrow :x1="9" :y1="55" :x2="125" :y2="55" :w="1.4" :head="8" />
      <VecArrow :x1="9" :y1="107" :x2="9" :y2="12" :w="1.4" :head="8" />
      <path :d="well" class="curve" />
      <path d="M23.3 77H96.8" fill="none" stroke="var(--c-vel)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
    </template>
  </LectureOverview>
</template>
