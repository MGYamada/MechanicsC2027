<script setup lang="ts">
// 散乱角60度。中心から近点へ向く軸を入射方向から120度傾ける。
const root = Math.sqrt(3)
const b = 40 * root
function point(t: number) {
  const x = 40 * (2 + Math.cosh(t))
  const y = b * Math.sinh(t)
  return [245 + (root*y-x)/2, 246 - (root*x+y)/2]
}
const orbit = Array.from({length: 121}, (_,i) => point(-1.61+i*3.07/120).join(' ')).join(' ')
</script>

<template>
  <svg class="fig" viewBox="0 0 420 276" role="img" aria-label="入射直線と中心の距離が衝突径数。斥力で上に曲がり、入射方向から60度散乱する例">
    <path d="M8 176.72H397M205 176.72L299.72 12.65M40 246H245" class="aux" />
    <polyline :points="orbit" class="curve" />
    <VecArrow :x1="point(-1.48)[0]" :y1="point(-1.48)[1]" :x2="point(-1.12)[0]" :y2="point(-1.12)[1]" color="var(--c-vel)" />
    <VecArrow :x1="point(1.11)[0]" :y1="point(1.11)[1]" :x2="point(1.44)[0]" :y2="point(1.44)[1]" color="var(--c-vel)" />
    <path d="M287 176.72A82 82 0 0 0 246 105.7" fill="none" stroke="var(--c-vel)" stroke-width="2" />
    <path d="M65 177V246M58 177H72M58 246H72" stroke="var(--c-ink)" stroke-width="1.6" />
    <circle cx="245" cy="246" r="6" fill="var(--c-hl)" />
    <text x="261" y="251">力の中心</text>
    <text x="18" y="139">入射</text><text x="312" y="53">出射</text>
    <SvgTex :x="292" :y="133" t="*χ*" color="var(--c-vel)" />
    <SvgTex :x="42" :y="218" t="*b*" />
  </svg>
</template>
