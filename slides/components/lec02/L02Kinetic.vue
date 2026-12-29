<!-- 第2回：動摩擦力の向き。面に対する速度と逆向きに働く -->
<template>
  <svg viewBox="0 0 420 282" class="fig">
    <!-- (a) -->
    <text x="10" y="20">(a) 床の上を滑る物体</text>
    <Ground :x1="20" :x2="400" :y="100" />
    <rect x="150" y="50" width="80" height="50" fill="#eef1f4" style="stroke: var(--c-ink)" stroke-width="2" />
    <VecArrow :x1="230" :y1="72" :x2="292" :y2="72" color="var(--c-vel)" :w="2.8" />
    <SvgTex :x="299" :y="78" t="**v**" color="var(--c-vel)" />
    <VecArrow :x1="150" :y1="93" :x2="88" :y2="93" color="var(--c-force)" :w="2.8" />
    <text x="142" y="82" text-anchor="end" style="fill: var(--c-force); font-size: 15px">動摩擦力</text>

    <!-- (b) -->
    <text x="10" y="150">(b) 動き出したベルトにのせた荷物</text>
    <rect x="50" y="222" width="320" height="22" rx="11" fill="#e9edf1" style="stroke: var(--c-ink)" stroke-width="2" />
    <circle cx="61" cy="233" r="6" style="fill: var(--c-aux)" />
    <circle cx="359" cy="233" r="6" style="fill: var(--c-aux)" />
    <rect x="180" y="180" width="60" height="42" fill="#eef1f4" style="stroke: var(--c-ink)" stroke-width="2" />
    <VecArrow :x1="150" :y1="264" :x2="228" :y2="264" color="var(--c-vel)" :w="2.4" />
    <text x="236" y="269" style="fill: var(--c-vel); font-size: 14px">ベルトの速度</text>
    <VecArrow :x1="180" :y1="202" :x2="118" :y2="202" color="var(--c-vel)" :w="2.2" dash="6 4" />
    <text x="176" y="188" text-anchor="end" style="fill: var(--c-vel); font-size: 14px">ベルトに対する速度</text>
    <VecArrow :x1="240" :y1="214" :x2="302" :y2="214" color="var(--c-force)" :w="2.8" />
    <text x="308" y="206" style="fill: var(--c-force); font-size: 15px">動摩擦力</text>
  </svg>
</template>
