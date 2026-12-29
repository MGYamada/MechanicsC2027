<!-- 第2回：発車する電車の床の上のボールを、ホームと電車から見る -->
<template>
  <svg viewBox="0 0 430 290" class="fig">
    <!-- (a) -->
    <text x="10" y="20">(a) ホームから見る</text>
    <Ground :x1="10" :x2="420" :y="122" />
    <rect x="70" y="52" width="230" height="58" rx="6" fill="#fff" style="stroke: var(--c-ink)" stroke-width="2" />
    <circle cx="110" cy="115" r="7" class="dot" />
    <circle cx="260" cy="115" r="7" class="dot" />
    <circle cx="185" cy="100" r="9" style="fill: var(--c-hl)" />
    <text x="185" y="78" text-anchor="middle" style="font-size: 15px">ボールは動かない</text>
    <VecArrow :x1="312" :y1="84" :x2="376" :y2="84" color="var(--c-acc)" :w="2.8" />
    <text x="352" y="68" text-anchor="middle" style="fill: var(--c-acc); font-size: 15px">電車の加速度</text>

    <!-- (b) -->
    <text x="10" y="170">(b) 電車の中から見る</text>
    <Ground :x1="10" :x2="420" :y="272" />
    <rect x="70" y="202" width="230" height="58" rx="6" fill="#fff" style="stroke: var(--c-ink)" stroke-width="2" />
    <circle cx="110" cy="265" r="7" class="dot" />
    <circle cx="260" cy="265" r="7" class="dot" />
    <circle cx="185" cy="250" r="9" style="fill: var(--c-hl)" />
    <VecArrow :x1="174" :y1="250" :x2="112" :y2="250" color="var(--c-acc)" :w="2.8" />
    <text x="185" y="228" text-anchor="middle" style="font-size: 15px">ボールは後ろへ加速する</text>
  </svg>
</template>
