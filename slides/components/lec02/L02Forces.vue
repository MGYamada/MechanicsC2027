<!-- 第2回：糸で引かれる床の上の物体が受ける力と、その相手 -->
<template>
  <svg viewBox="0 0 400 285" class="fig">
    <Ground :x1="20" :x2="380" :y="215" />
    <rect x="130" y="145" width="100" height="70" fill="#eef1f4" style="stroke: var(--c-ink)" stroke-width="2" />
    <line x1="230" y1="180" x2="374" y2="180" style="stroke: var(--c-aux)" stroke-width="1.6" />

    <VecArrow :x1="230" :y1="180" :x2="318" :y2="180" color="var(--c-force)" :w="2.8" />
    <VecArrow :x1="168" :y1="180" :x2="168" :y2="268" color="var(--c-force)" :w="2.8" />
    <VecArrow :x1="192" :y1="215" :x2="192" :y2="127" color="var(--c-force)" :w="2.8" />
    <VecArrow :x1="130" :y1="208" :x2="56" :y2="208" color="var(--c-force)" :w="2.8" />

    <text x="240" y="168"><tspan style="fill: var(--c-force)">張力</tspan><tspan style="fill: var(--c-sub); font-size: 13px">（糸から）</tspan></text>
    <text x="158" y="264" text-anchor="end"><tspan style="fill: var(--c-force)">重力</tspan><tspan style="fill: var(--c-sub); font-size: 13px">（地球から）</tspan></text>
    <text x="200" y="132"><tspan style="fill: var(--c-force)">垂直抗力</tspan><tspan style="fill: var(--c-sub); font-size: 13px">（床から）</tspan></text>
    <text x="124" y="196" text-anchor="end"><tspan style="fill: var(--c-force)">摩擦力</tspan><tspan style="fill: var(--c-sub); font-size: 13px">（床から）</tspan></text>
  </svg>
</template>
