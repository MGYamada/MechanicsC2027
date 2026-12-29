<!-- 第2回：机の上の本。本が受ける力（緑）と、その反作用（橙） -->
<template>
  <svg viewBox="0 0 470 312" class="fig">
    <rect x="50" y="150" width="370" height="85" fill="#f3f5f7" style="stroke: var(--c-ink)" stroke-width="2" />
    <Ground :x1="15" :x2="455" :y="235" />
    <rect x="175" y="125" width="90" height="25" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
    <text x="167" y="143" text-anchor="end">本</text>
    <text x="68" y="180">机</text>
    <text x="445" y="266" text-anchor="end">地球</text>

    <VecArrow :x1="205" :y1="137" :x2="205" :y2="192" color="var(--c-force)" :w="3" />
    <VecArrow :x1="238" :y1="150" :x2="238" :y2="95" color="var(--c-force)" :w="3" />
    <VecArrow :x1="238" :y1="152" :x2="238" :y2="207" color="var(--c-hl)" :w="3" />
    <VecArrow :x1="205" :y1="302" :x2="205" :y2="247" color="var(--c-hl)" :w="3" />

    <text x="195" y="190" text-anchor="end" style="fill: var(--c-force)">① 重力</text>
    <text x="248" y="108" style="fill: var(--c-force)">③ 垂直抗力</text>
    <text x="248" y="202" style="fill: var(--c-hl)">④ 本が机を押す力</text>
    <text x="195" y="292" text-anchor="end" style="fill: var(--c-hl)">② 本が地球を引く力</text>
  </svg>
</template>
