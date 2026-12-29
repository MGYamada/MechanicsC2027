<!-- 第3回：落下の3つの段階。抵抗力が増えて、重力とつり合うまで -->
<script setup lang="ts">
const cols = [
  { x: 75, t1: '落ち始め', t2: '抵抗力は小さい', bv: 8, v: 12, a: '*a* ≈ *g*' },
  { x: 210, t1: '途中', t2: '抵抗力が増える', bv: 42, v: 45, a: '0 < *a* < *g*' },
  { x: 345, t1: '十分に時間が経つと', t2: '重力とつり合う', bv: 70, v: 75, a: '*a* ≈ 0' },
]
</script>

<template>
  <svg viewBox="0 0 420 276" class="fig">
    <g v-for="c in cols" :key="c.x">
      <text :x="c.x" y="22" text-anchor="middle" style="font-size: 15px">{{ c.t1 }}</text>
      <text :x="c.x" y="44" text-anchor="middle" style="font-size: 14px; fill: var(--c-sub)">{{ c.t2 }}</text>
      <circle :cx="c.x" cy="140" r="15" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
      <VecArrow :x1="c.x" :y1="155" :x2="c.x" :y2="225" color="var(--c-force)" :w="3" />
      <VecArrow :x1="c.x" :y1="125" :x2="c.x" :y2="125 - c.bv" color="var(--c-force)" :w="3" />
      <VecArrow :x1="c.x + 36" :y1="125" :x2="c.x + 36" :y2="125 + c.v" color="var(--c-vel)" :w="2.6" />
      <SvgTex :x="c.x - 9" :y="208" t="*mg*" anchor="end" :size="15" color="var(--c-force)" />
      <SvgTex :x="c.x - 9" :y="Math.min(130 - c.bv / 2, 118)" t="*bv*" anchor="end" :size="15" color="var(--c-force)" />
      <SvgTex :x="c.x + 44" :y="130 + c.v / 2" t="*v*" :size="15" color="var(--c-vel)" />
      <SvgTex :x="c.x" :y="262" :t="c.a" anchor="middle" :size="16" color="var(--c-acc)" />
    </g>
  </svg>
</template>
