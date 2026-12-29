<!--
  第4回：減衰振動の x–t グラフ。
    mode="under"     不足減衰（振幅の包絡線つき）
    mode="critical"  臨界減衰（静かに放す場合と、平衡点に向けて打ち出す場合）
    mode="over"      過減衰（抵抗が強いほど、戻るのが遅い）
    mode="compare"   3つの場合の比較
-->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'
import { damped } from '../../utils/osc'

const props = withDefaults(defineProps<{ mode?: 'under' | 'critical' | 'over' | 'compare' }>(), { mode: 'under' })

const cfg = {
  under: { tmax: 38, y0: 140, sc: 100, h: 262 },
  critical: { tmax: 8, y0: 176, sc: 136, h: 262 },
  over: { tmax: 16, y0: 226, sc: 180, h: 262 },
  compare: { tmax: 16, y0: 168, sc: 130, h: 262 },
}[props.mode]
const X = (t: number) => 45 + (t * 340) / cfg.tmax
const Y = (v: number) => cfg.y0 - cfg.sc * v
const path = (f: (t: number) => number) => fnPath(f, 0, cfg.tmax, X, Y, 300)

// 不足減衰
const g = 0.12
const w1 = Math.sqrt(1 - g * g)
const env = (t: number) => Math.exp(-g * t) / w1

// 凡例
type Row = { label: string, color: string, dash?: string }
const legend: { x: number, y: number, rows: Row[] } = props.mode === 'over'
  ? {
      x: 232,
      y: 32,
      rows: [
        { label: '*γ* = 4*ω*_{0}', color: 'var(--c-vel)' },
        { label: '*γ* = 2.5*ω*_{0}', color: 'var(--c-ink)' },
        { label: '*γ* = 1.5*ω*_{0}', color: 'var(--c-hl)' },
        { label: '*γ* = *ω*_{0}（臨界減衰）', color: 'var(--c-sub)', dash: '6 4' },
      ],
    }
  : props.mode === 'compare'
    ? {
        x: 196,
        y: 30,
        rows: [
          { label: '不足減衰（*γ* = 0.2*ω*_{0}）', color: 'var(--c-ink)' },
          { label: '臨界減衰（*γ* = *ω*_{0}）', color: 'var(--c-hl)' },
          { label: '過減衰（*γ* = 3*ω*_{0}）', color: 'var(--c-vel)' },
        ],
      }
    : { x: 0, y: 0, rows: [] }

const pk = [1, 2].map(n => ({ x: X((2 * Math.PI * n) / w1), y: Y(Math.exp((-g * 2 * Math.PI * n) / w1)) }))
</script>

<template>
  <svg :viewBox="`0 0 410 ${cfg.h}`" class="fig">
    <VecArrow :x1="45" :y1="cfg.y0" :x2="402" :y2="cfg.y0" :w="1.8" />
    <VecArrow :x1="45" :y1="cfg.h - 8" :x2="45" :y2="12" :w="1.8" />
    <SvgTex :x="24" :y="22" t="*x*" />
    <SvgTex :x="396" :y="cfg.y0 + 20" t="*t*" />
    <SvgTex :x="28" :y="cfg.y0 + 6" t="O" />
    <SvgTex :x="38" :y="Y(1) + 6" t="*x*_{0}" anchor="end" :size="16" />

    <template v-if="mode === 'under'">
      <path :d="path(env)" fill="none" style="stroke: var(--c-hl)" stroke-width="1.6" stroke-dasharray="6 4" />
      <path :d="path(t => -env(t))" fill="none" style="stroke: var(--c-hl)" stroke-width="1.6" stroke-dasharray="6 4" />
      <path class="aux" :d="`M${pk[0].x} 30 L${pk[0].x} ${pk[0].y} M${pk[1].x} 30 L${pk[1].x} ${pk[1].y}`" />
      <path class="curve" :d="path(damped(g, 1, 0))" />
      <VecArrow :x1="(pk[0].x + pk[1].x) / 2" :y1="36" :x2="pk[0].x" :y2="36" :w="1.4" :head="8" color="var(--c-sub)" />
      <VecArrow :x1="(pk[0].x + pk[1].x) / 2" :y1="36" :x2="pk[1].x" :y2="36" :w="1.4" :head="8" color="var(--c-sub)" />
      <SvgTex :x="(pk[0].x + pk[1].x) / 2" :y="27" t="2*π*/*ω*_{1}" anchor="middle" :size="15" />
      <SvgTex :x="196" :y="100" t="振幅 ∝ *e*^{−*γt*}" :size="15" color="var(--c-hl)" />
    </template>

    <template v-else-if="mode === 'critical'">
      <path class="curve" :d="path(damped(1, 1, 0))" />
      <path class="curve" :d="path(damped(1, 1, -3))" style="stroke: var(--c-hl)" />
      <text :x="X(1.9)" :y="Y(0.5)" style="font-size: 14px">静かに放す</text>
      <text :x="X(1)" :y="Y(-0.56)" style="font-size: 14px; fill: var(--c-hl)">平衡点に向けて打ち出す</text>
    </template>

    <template v-else-if="mode === 'over'">
      <path :d="path(damped(1, 1, 0))" fill="none" style="stroke: var(--c-sub)" stroke-width="1.8" stroke-dasharray="6 4" />
      <path class="curve" :d="path(damped(1.5, 1, 0))" style="stroke: var(--c-hl)" />
      <path class="curve" :d="path(damped(2.5, 1, 0))" />
      <path class="curve" :d="path(damped(4, 1, 0))" style="stroke: var(--c-vel)" />
    </template>

    <template v-else>
      <path class="curve" :d="path(damped(0.2, 1, 0))" />
      <path class="curve" :d="path(damped(3, 1, 0))" style="stroke: var(--c-vel)" />
      <path class="curve" :d="path(damped(1, 1, 0))" style="stroke: var(--c-hl)" />
    </template>

    <g v-for="(l, k) in legend.rows" :key="k">
      <line :x1="legend.x" :y1="legend.y + 22 * k" :x2="legend.x + 26" :y2="legend.y + 22 * k" :style="{ stroke: l.color }" :stroke-width="l.dash ? 1.8 : 2.4" :stroke-dasharray="l.dash" />
      <SvgTex :x="legend.x + 34" :y="legend.y + 5 + 22 * k" :t="l.label" :size="14" />
    </g>
  </svg>
</template>
