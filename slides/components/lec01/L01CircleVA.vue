<!-- 第1回：等速円運動の位置・速度・加速度の向き -->
<script setup lang="ts">
const C = [190, 185]
const R = 105
function at(deg: number) {
  const a = (deg * Math.PI) / 180
  const c = Math.cos(a)
  const s = Math.sin(a)
  const x = C[0] + R * c
  const y = C[1] - R * s
  return {
    x,
    y,
    v: [x - s * 72, y - c * 72], // 接線方向（反時計回り）
    a: [x - c * 52, y + s * 52], // 中心向き
  }
}
const p1 = at(35)
const p2 = at(155)
const p3 = at(275)
</script>

<template>
  <svg viewBox="0 0 400 350" class="fig">
    <circle :cx="C[0]" :cy="C[1]" :r="R" fill="none" style="stroke: var(--c-aux)" stroke-width="2" />
    <path class="aux" :d="`M${C[0]} ${C[1]} L${p2.x} ${p2.y} M${C[0]} ${C[1]} L${p3.x} ${p3.y}`" />
    <circle :cx="C[0]" :cy="C[1]" r="3.5" class="dot" />
    <SvgTex :x="C[0] + 8" :y="C[1] + 20" t="O" />

    <VecArrow :x1="C[0]" :y1="C[1]" :x2="p1.x" :y2="p1.y" :w="2.8" />
    <SvgTex :x="220" :y="150" t="**r**" :size="19" />

    <g v-for="(p, k) in [p1, p2, p3]" :key="k">
      <VecArrow :x1="p.x" :y1="p.y" :x2="p.v[0]" :y2="p.v[1]" color="var(--c-vel)" :w="2.8" />
      <VecArrow v-if="k > 0" :x1="p.x" :y1="p.y" :x2="p.a[0]" :y2="p.a[1]" color="var(--c-acc)" :w="2.8" />
      <circle :cx="p.x" :cy="p.y" r="5.5" class="dot" />
    </g>
    <SvgTex :x="p1.v[0] + 12" :y="p1.v[1] + 8" t="**v**" color="var(--c-vel)" :size="19" />
    <SvgTex :x="p2.v[0] - 8" :y="p2.v[1] + 4" t="**v**" color="var(--c-vel)" :size="19" anchor="end" />
    <SvgTex :x="p3.v[0] + 8" :y="p3.v[1] + 6" t="**v**" color="var(--c-vel)" :size="19" />
    <SvgTex :x="p2.a[0] - 14" :y="p2.a[1] + 22" t="**a**" color="var(--c-acc)" :size="19" />
    <SvgTex :x="p3.a[0] + 10" :y="p3.a[1] + 14" t="**a**" color="var(--c-acc)" :size="19" />
  </svg>
</template>
