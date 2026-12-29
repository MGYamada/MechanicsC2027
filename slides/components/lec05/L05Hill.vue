<!--
  第5回：谷と山のある位置エネルギーのグラフ。
    mode="slope"   傾きと力の向き（力は、グラフを下る向き）
    mode="levels"  エネルギーの値による運動の違い（E1 は山より低く、E2 は山より高い）
    mode="equil"   平衡点（傾きがゼロの点）
    mode="stab"    安定な平衡点と不安定な平衡点
-->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'
import { ballOn, dHill, hill } from '../../utils/pot'

withDefaults(defineProps<{ mode?: 'slope' | 'levels' | 'equil' | 'stab' }>(), { mode: 'slope' })

const SX = 143
const SY = 70
const X = (u: number) => 62 + (u + 0.72) * SX
const Y = (h: number) => 205 - SY * h
const curve = fnPath(hill, -0.72, 1.62, X, Y, 200)
const ball = (u: number, r = 8) => ballOn(X(u), Y(hill(u)), dHill(u), SX, SY, r)
const pc = 'var(--slidev-theme-primary)'

// slope：3つの場所での力
const forces = [
  { u: -0.42, len: 46, label: '*F* > 0', tx: 64, ty: 222, text: '傾きが負' },
  { u: 0.5, len: -30, label: '*F* < 0', tx: 244, ty: 202, text: '傾きが正' },
  { u: 1.38, len: 34, label: '*F* > 0', tx: 318, ty: 224, text: '傾きが負' },
].map((f) => {
  const [bx, by] = ball(f.u)
  return { ...f, bx, by, x1: bx + Math.sign(f.len) * 9, x2: bx + Math.sign(f.len) * 9 + f.len }
})

// levels：折り返し点
const r3 = Math.sqrt(3)
const e1 = { y: Y(0.5), a: X((1 - r3) / 2), b: X(0.5), c: X((1 + r3) / 2) }
const e2 = { y: Y(1.5), a: X(-0.5975) }

// equil / stab
const vx = X(0)
const vy = Y(0)
const hx = X(1)
const hy = Y(1)
const b1 = ball(0.22)
const b2 = ball(1.16)
const g1 = ball(0)
const g2 = ball(1)
</script>

<template>
  <svg viewBox="0 0 420 286" class="fig">
    <VecArrow :x1="40" :y1="258" :x2="410" :y2="258" :w="1.8" />
    <VecArrow :x1="45" :y1="268" :x2="45" :y2="12" :w="1.8" />
    <SvgTex :x="24" :y="24" t="*U*" />
    <SvgTex :x="402" :y="278" t="*x*" />

    <template v-if="mode === 'levels'">
      <line :x1="e1.b" :y1="e1.y" :x2="e1.c" :y2="e1.y" style="stroke: var(--c-vel)" stroke-width="1.4" stroke-dasharray="5 4" />
      <line :x1="e1.a" :y1="e1.y" :x2="e1.b" :y2="e1.y" style="stroke: var(--c-vel)" stroke-width="3.2" />
      <line :x1="e1.c" :y1="e1.y" :x2="398" :y2="e1.y" style="stroke: var(--c-vel)" stroke-width="3.2" />
      <line :x1="e2.a" :y1="e2.y" :x2="398" :y2="e2.y" style="stroke: var(--c-hl)" stroke-width="3.2" />
    </template>

    <template v-if="mode === 'equil' || mode === 'stab'">
      <path class="aux" :d="`M${vx} ${vy} L${vx} 258 M${hx} ${hy} L${hx} 258`" />
    </template>

    <path class="curve" :d="curve" />

    <template v-if="mode === 'slope'">
      <text x="232" y="30" text-anchor="middle" style="font-size: 14px; fill: var(--c-sub)">力は、グラフを下る向きにはたらく</text>
      <g v-for="f in forces" :key="f.u">
        <circle :cx="f.bx" :cy="f.by" r="8" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
        <VecArrow :x1="f.x1" :y1="f.by" :x2="f.x2" :y2="f.by" color="var(--c-force)" :w="3" :head="11" />
        <SvgTex :x="(f.x1 + f.x2) / 2" :y="f.by - 10" :t="f.label" anchor="middle" :size="15" color="var(--c-force)" />
        <text :x="f.tx" :y="f.ty" style="font-size: 14px; fill: var(--c-sub)">{{ f.text }}</text>
      </g>
    </template>

    <template v-else-if="mode === 'levels'">
      <circle v-for="x in [e1.a, e1.b, e1.c]" :key="x" :cx="x" :cy="e1.y" r="4.5" style="fill: var(--c-vel)" />
      <circle :cx="e2.a" :cy="e2.y" r="4.5" style="fill: var(--c-hl)" />
      <SvgTex :x="402" :y="e1.y + 6" t="*E*_{1}" color="var(--c-vel)" />
      <SvgTex :x="402" :y="e2.y + 6" t="*E*_{2}" color="var(--c-hl)" />
      <text :x="(e1.a + e1.b) / 2" :y="e1.y - 10" text-anchor="middle" style="font-size: 14px; fill: var(--c-vel)">往復する</text>
      <text x="250" :y="e2.y - 10" text-anchor="middle" style="font-size: 14px; fill: var(--c-hl)">山を越えて進む</text>
    </template>

    <template v-else-if="mode === 'equil'">
      <line :x1="vx - 34" :y1="vy" :x2="vx + 34" :y2="vy" style="stroke: var(--c-hl)" stroke-width="2.4" />
      <line :x1="hx - 34" :y1="hy" :x2="hx + 34" :y2="hy" style="stroke: var(--c-hl)" stroke-width="2.4" />
      <circle :cx="vx" :cy="vy" r="5" class="dot" />
      <circle :cx="hx" :cy="hy" r="5" class="dot" />
      <text :x="vx" :y="vy - 16" text-anchor="middle" style="font-size: 14px">谷の底</text>
      <text :x="hx" :y="hy - 16" text-anchor="middle" style="font-size: 14px">山の頂上</text>
      <text :x="vx" y="278" text-anchor="middle" style="font-size: 14px; fill: var(--c-sub)">平衡点</text>
      <text :x="hx" y="278" text-anchor="middle" style="font-size: 14px; fill: var(--c-sub)">平衡点</text>
    </template>

    <template v-else>
      <circle :cx="g1[0]" :cy="g1[1]" r="8" fill="none" class="aux" />
      <circle :cx="g2[0]" :cy="g2[1]" r="8" fill="none" class="aux" />
      <circle :cx="b1[0]" :cy="b1[1]" r="8" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
      <VecArrow :x1="b1[0] - 9" :y1="b1[1]" :x2="b1[0] - 41" :y2="b1[1]" color="var(--c-force)" :w="3" :head="11" />
      <circle :cx="b2[0]" :cy="b2[1]" r="8" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
      <VecArrow :x1="b2[0] + 9" :y1="b2[1]" :x2="b2[0] + 41" :y2="b2[1]" color="var(--c-force)" :w="3" :head="11" />
      <text :x="vx" :y="vy - 62" text-anchor="middle" :style="{ fill: pc, fontSize: '16px', fontWeight: 700 }">安定</text>
      <text :x="vx" :y="vy - 42" text-anchor="middle" style="font-size: 13px; fill: var(--c-sub)">力が引き戻す</text>
      <text :x="hx + 8" :y="hy - 50" text-anchor="middle" :style="{ fill: pc, fontSize: '16px', fontWeight: 700 }">不安定</text>
      <text :x="hx + 8" :y="hy - 30" text-anchor="middle" style="font-size: 13px; fill: var(--c-sub)">力が遠ざける</text>
      <text :x="vx" y="278" text-anchor="middle" style="font-size: 14px; fill: var(--c-sub)">平衡点</text>
      <text :x="hx" y="278" text-anchor="middle" style="font-size: 14px; fill: var(--c-sub)">平衡点</text>
    </template>
  </svg>
</template>
