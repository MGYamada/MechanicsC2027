<!-- 第4回：位相の意味。等速円運動を x 軸に射影すると単振動になる -->
<script setup lang="ts">
import { arcPath } from '../../utils/plot'

const CX = 200
const CY = 118
const R = 90
const th = (40 * Math.PI) / 180
const px = CX + R * Math.cos(th)
const py = CY - R * Math.sin(th)
const circle = arcPath(CX, CY, R, 0, 359.9)
const ang = arcPath(CX, CY, 32, 0, 40)
const rot = arcPath(CX, CY, R + 14, 122, 150)
const pt = (deg: number, r: number) => [CX + r * Math.cos((deg * Math.PI) / 180), CY - r * Math.sin((deg * Math.PI) / 180)]
const [ax, ay] = pt(149, R + 14)
const [bx, by] = pt(155, R + 14)
</script>

<template>
  <svg viewBox="0 0 400 300" class="fig">
    <SvgTex :x="6" :y="22" t="位相 *θ* = *ω*_{0}*t* + *ϕ*" :size="15" />
    <path class="aux" :d="`${circle} Z`" />
    <path class="aux" :d="`M${CX - R - 22} ${CY} L${CX + R + 22} ${CY} M${px} ${py} L${px} 250`" />
    <path :d="ang" fill="none" style="stroke: var(--c-ink)" stroke-width="1.3" />
    <path :d="rot" fill="none" style="stroke: var(--c-sub)" stroke-width="1.4" />
    <VecArrow :x1="ax" :y1="ay" :x2="bx" :y2="by" :w="1.4" :head="9" color="var(--c-sub)" />
    <SvgTex :x="76" :y="50" t="*ω*_{0}" :size="16" color="var(--c-sub)" />
    <line :x1="CX" :y1="CY" :x2="px" :y2="py" style="stroke: var(--c-ink)" stroke-width="2" />
    <circle :cx="px" :cy="py" r="5" class="dot" />
    <SvgTex :x="238" :y="111" t="*θ*" :size="16" />
    <SvgTex :x="222" :y="78" t="*A*" :size="16" />

    <VecArrow :x1="92" :y1="250" :x2="330" :y2="250" :w="1.8" />
    <path d="M110 245 L110 255 M200 245 L200 255 M290 245 L290 255" style="stroke: var(--c-ink)" stroke-width="1.6" />
    <SvgTex :x="110" :y="274" t="−*A*" anchor="middle" :size="16" />
    <SvgTex :x="200" :y="274" t="O" anchor="middle" :size="16" />
    <SvgTex :x="290" :y="274" t="*A*" anchor="middle" :size="16" />
    <SvgTex :x="338" :y="255" t="*x*" :size="17" />
    <circle :cx="px" cy="250" r="6" style="fill: var(--c-hl)" />
    <SvgTex :x="px" :y="238" t="*A* cos *θ*" anchor="middle" :size="15" color="var(--c-hl)" />
  </svg>
</template>
