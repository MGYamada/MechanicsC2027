<script setup lang="ts">
import { fnPath } from '../../utils/plot'
const X = (t: number) => 50 + 50 * t
function trace(j: number, sign: number) {
  return fnPath(t => {
    const envelope = j ? Math.sin(t) : Math.cos(t)
    return envelope * (sign || (j ? Math.sin(11*t) : Math.cos(11*t)))
  }, 0, 2*Math.PI, X, y => 67+130*j-48*y, 700)
}
</script>

<template>
  <svg class="fig" viewBox="0 0 410 280" role="img" aria-label="左の変位の振幅が小さくなると右の振幅が大きくなるうなり">
    <path d="M50 10V255M128.54 10V255M207.08 10V255M285.62 10V255M364.16 10V255" class="aux" />
    <g v-for="j in [0,1]" :key="j">
      <VecArrow :x1="50" :y1="67+130*j" :x2="394" :y2="67+130*j" :w="1.3" :head="8" />
      <SvgTex :x="8" :y="73+130*j" :t="j?'*y*/*A*':'*x*/*A*'" />
      <path v-for="s in [-1,1]" :key="s" :d="trace(j,s)" fill="none" stroke="var(--c-hl)" stroke-width="1.6" />
      <path :d="trace(j,0)" fill="none" stroke="var(--c-vel)" stroke-width="2" />
    </g>
    <text x="46" y="275">0</text><text x="188" y="275">3.14</text><text x="343" y="275">6.28</text>
    <text x="368" y="222">t (s)</text>
  </svg>
</template>
