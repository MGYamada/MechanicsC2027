<!-- 第1回：同じ加速度 a = kt でも初期条件が違えば運動は異なる -->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'

const k = 0.25
const X = (t: number) => 55 + t * 70
const Y = (x: number) => 215 - x * 30
const cases = [
  { x0: 0, v0: 0.9, c: '#2e8b57', label: '*v*_{0} > 0' },
  { x0: 1.5, v0: 0, c: 'var(--c-vel)', label: '*x*_{0} > 0' },
  { x0: 0, v0: 0, c: 'var(--c-ink)', label: '*x*_{0} = 0, *v*_{0} = 0' },
  { x0: 0, v0: -0.9, c: 'var(--c-hl)', label: '*v*_{0} < 0' },
].map((s) => {
  const f = (t: number) => s.x0 + s.v0 * t + (k * t ** 3) / 6
  return { ...s, d: fnPath(f, 0, 4, X, Y), yEnd: Y(f(4)) }
})
</script>

<template>
  <svg viewBox="0 0 470 290" class="fig">
    <VecArrow :x1="55" :y1="215" :x2="352" :y2="215" :w="1.8" />
    <VecArrow :x1="55" :y1="282" :x2="55" :y2="12" :w="1.8" />
    <SvgTex :x="346" :y="236" t="*t*" />
    <SvgTex :x="34" :y="22" t="*x*" />
    <SvgTex :x="36" :y="220" t="O" />
    <g v-for="s in cases" :key="s.label">
      <path class="curve" :d="s.d" :style="{ stroke: s.c }" />
      <SvgTex :x="342" :y="s.yEnd + 5" :t="s.label" :color="s.c" :size="15" />
    </g>
  </svg>
</template>
