<!--
  第4回：強制振動の解 ＝ 過渡応答 ＋ 定常振動。
    指定なし  不足減衰。静止した状態から外力を加え始めた場合（過渡応答は振動しながら消える）
    critical  臨界減衰。位置 x0 から静かに放し、同時に外力を加え始めた場合（過渡応答は振動せずに消える）
-->
<script setup lang="ts">
import { fnPath } from '../../utils/plot'
import { damped, steady } from '../../utils/osc'

const props = defineProps<{ critical?: boolean }>()

// x0 は、定常振動の振幅を 1 としたときの初期位置
const c = props.critical
  ? { g: 1, W: 1.5, x0: 2, tmax: 25, sc: 20, ys: [80, 132, 226], axes: 'M112 12 L112 90 M112 104 L112 160 M112 176 L112 256', lab: [50, 129, 208], sign: [102, 176], mark: 7, note: '振動しない' }
  : { g: 0.08, W: 0.6, x0: 0, tmax: 60, sc: 30, ys: [40, 118, 220], axes: 'M112 16 L112 64 M112 82 L112 154 M112 172 L112 268', lab: [37, 115, 212], sign: [86, 174], mark: 36, note: 'やがて消える' }
const { delta } = steady(c.g, c.W)
const st = (t: number) => Math.sin(c.W * t - delta)
const tr = damped(c.g, c.x0 + Math.sin(delta), -c.W * Math.cos(delta))
const X = (t: number) => 112 + (t * 291) / c.tmax
const path = (f: (t: number) => number, y: number) => fnPath(f, 0, c.tmax, X, v => y - c.sc * v, 300)
const p1 = path(tr, c.ys[0])
const p2 = path(st, c.ys[1])
const p3 = path(t => tr(t) + st(t), c.ys[2])
const xe = X(c.mark)
</script>

<template>
  <svg viewBox="0 0 420 286" class="fig">
    <path class="aux" :d="`M${xe} 10 L${xe} 266`" style="stroke-width: 1" />
    <g v-for="y in c.ys" :key="y">
      <VecArrow :x1="112" :y1="y" :x2="412" :y2="y" :w="1.4" :head="9" />
    </g>
    <path :d="c.axes" style="stroke: var(--c-ink)" stroke-width="1.4" />
    <path :d="p1" fill="none" style="stroke: var(--c-hl)" stroke-width="2.2" />
    <path :d="p2" fill="none" style="stroke: var(--c-sub)" stroke-width="2.2" />
    <path class="curve" :d="p3" />

    <text x="8" :y="c.lab[0]" style="font-size: 14px; fill: var(--c-hl)">過渡応答</text>
    <text x="8" :y="c.lab[0] + 18" style="font-size: 13px; fill: var(--c-sub)">{{ c.note }}</text>
    <text x="44" :y="c.sign[0]" text-anchor="middle" style="font-size: 18px">＋</text>
    <text x="8" :y="c.lab[1]" style="font-size: 14px">定常振動</text>
    <text x="8" :y="c.lab[1] + 18" style="font-size: 13px; fill: var(--c-sub)">ずっと続く</text>
    <text x="44" :y="c.sign[1]" text-anchor="middle" style="font-size: 18px">＝</text>
    <text x="8" :y="c.lab[2]" style="font-size: 14px">実際の運動</text>
    <SvgTex :x="44" :y="c.lab[2] + 22" t="*x*(*t*)" anchor="middle" :size="15" />
    <SvgTex v-if="critical" :x="106" :y="c.ys[2] - c.sc * c.x0 + 5" t="*x*_{0}" anchor="end" :size="15" />
    <SvgTex :x="406" :y="c.ys[2] + 18" t="*t*" :size="16" />
    <text :x="xe + 6" y="281" style="font-size: 13px; fill: var(--c-sub)">定常振動だけが残る</text>
  </svg>
</template>
