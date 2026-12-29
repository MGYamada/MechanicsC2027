<!-- 第1回：Δt → 0 で弦の向きが接線の向きに近づく -->
<script setup lang="ts">
import type { Pt } from '../../utils/plot'
import { bez, bezPath, bezTan } from '../../utils/plot'

const C: Pt[] = [[40, 225], [100, 60], [240, 30], [365, 150]]
const whole = bezPath(C, 0, 0.94)
const head = [bez(C, 0.92), bez(C, 1)]
const P = bez(C, 0.18)
const T = bezTan(C, 0.18)
const tip = [P[0] + T[0] * 105, P[1] + T[1] * 105]
const others = [
  { p: bez(C, 0.85), o: 0.35 },
  { p: bez(C, 0.62), o: 0.55 },
  { p: bez(C, 0.4), o: 0.8 },
]
</script>

<template>
  <svg viewBox="0 0 400 260" class="fig">
    <path class="curve" :d="whole" style="stroke: var(--c-aux)" />
    <VecArrow :x1="head[0][0]" :y1="head[0][1]" :x2="head[1][0]" :y2="head[1][1]" color="var(--c-aux)" />
    <g v-for="(c, k) in others" :key="k" :opacity="c.o">
      <line :x1="P[0]" :y1="P[1]" :x2="c.p[0]" :y2="c.p[1]" style="stroke: var(--c-ink)" stroke-width="1.8" />
      <circle :cx="c.p[0]" :cy="c.p[1]" r="4.5" class="dot" />
    </g>
    <VecArrow :x1="P[0]" :y1="P[1]" :x2="tip[0]" :y2="tip[1]" color="var(--c-vel)" :w="3" :head="14" />
    <circle :cx="P[0]" :cy="P[1]" r="5.5" class="dot" />
    <SvgTex :x="P[0] - 12" :y="P[1] + 22" t="**r**(*t*)" anchor="end" />
    <SvgTex :x="tip[0] - 26" :y="tip[1] - 6" t="**v**(*t*)" color="var(--c-vel)" :size="19" anchor="end" />
    <SvgTex :x="others[0].p[0] - 14" :y="others[0].p[1] + 30" t="**r**(*t*+Δ*t*)" anchor="end" />
    <SvgTex :x="235" :y="190" t="Δ*t* → 0 で弦は接線に近づく" color="var(--c-sub)" :size="15" anchor="middle" />
  </svg>
</template>
