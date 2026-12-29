<!-- 第2回：2つの物体が及ぼし合う力（作用と反作用） -->
<template>
  <svg viewBox="0 0 420 190" class="fig">
    <line x1="105" y1="100" x2="315" y2="100" class="aux" />
    <circle cx="105" cy="100" r="32" fill="#eef1f4" style="stroke: var(--c-ink)" stroke-width="2" />
    <circle cx="315" cy="100" r="24" fill="#eef1f4" style="stroke: var(--c-ink)" stroke-width="2" />
    <text x="105" y="54" text-anchor="middle">物体 A</text>
    <text x="315" y="62" text-anchor="middle">物体 B</text>

    <VecArrow :x1="105" :y1="100" :x2="182" :y2="100" color="var(--c-force)" :w="3" />
    <VecArrow :x1="315" :y1="100" :x2="238" :y2="100" color="var(--c-hl)" :w="3" />
    <SvgTex :x="160" :y="86" t="**F**_{\rm AB}" color="var(--c-force)" anchor="middle" :size="19" />
    <SvgTex :x="262" :y="86" t="**F**_{\rm BA}" color="var(--c-hl)" anchor="middle" :size="19" />

    <text x="130" y="160" text-anchor="middle" style="fill: var(--c-force); font-size: 14px">A が B から受ける力</text>
    <text x="295" y="160" text-anchor="middle" style="fill: var(--c-hl); font-size: 14px">B が A から受ける力</text>
  </svg>
</template>
