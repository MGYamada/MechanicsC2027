<!-- 第4回：単振動になるほかの例（鉛直につるしたばね、単振り子） -->
<script setup lang="ts">
import { arcPath, springPath } from '../../utils/plot'

const spring = springPath(100, 28, 100, 172, 9, 9, 10)
const hatch = (x1: number, x2: number) => {
  let d = ''
  for (let x = x1 + 4; x <= x2 - 8; x += 12)
    d += `M${x} 28 l8 -9 `
  return d
}
const PX = 295
const PY = 28
const L = 170
const bx = PX + L * Math.sin((25 * Math.PI) / 180)
const by = PY + L * Math.cos((25 * Math.PI) / 180)
const swing = arcPath(PX, PY, L, -118, -62)
const ang = arcPath(PX, PY, 42, -90, -65)
const sArc = arcPath(PX, PY, L, -90, -65)
</script>

<template>
  <svg viewBox="0 0 420 270" class="fig">
    <!-- 鉛直につるしたばね -->
    <path :d="hatch(60, 140)" style="stroke: var(--c-aux); fill: none" stroke-width="1.2" />
    <line x1="60" y1="28" x2="140" y2="28" style="stroke: var(--c-ink)" stroke-width="2" stroke-linecap="round" />
    <path :d="spring" fill="none" style="stroke: var(--c-ink)" stroke-width="1.6" stroke-linejoin="round" />
    <rect x="78" y="172" width="44" height="34" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
    <path class="aux" d="M40 142 L176 142" />
    <text x="128" y="135" style="font-size: 13px; fill: var(--c-sub)">つり合いの位置</text>
    <VecArrow :x1="150" :y1="142" :x2="150" :y2="172" :w="2" :head="9" color="var(--c-hl)" />
    <SvgTex :x="158" :y="164" t="*x*" :size="16" color="var(--c-hl)" />
    <text x="100" y="262" text-anchor="middle" style="font-size: 14px">鉛直につるしたばね</text>

    <!-- 単振り子 -->
    <path :d="hatch(255, 335)" style="stroke: var(--c-aux); fill: none" stroke-width="1.2" />
    <line x1="255" y1="28" x2="335" y2="28" style="stroke: var(--c-ink)" stroke-width="2" stroke-linecap="round" />
    <path class="aux" :d="`M${PX} ${PY} L${PX} 214`" />
    <path class="aux" :d="swing" />
    <path :d="sArc" fill="none" style="stroke: var(--c-hl)" stroke-width="2.6" />
    <path :d="ang" fill="none" style="stroke: var(--c-ink)" stroke-width="1.3" />
    <line :x1="PX" :y1="PY" :x2="bx" :y2="by" style="stroke: var(--c-ink)" stroke-width="1.8" />
    <VecArrow :x1="bx" :y1="by" :x2="bx" :y2="by + 46" color="var(--c-force)" :w="3" />
    <circle :cx="bx" :cy="by" r="11" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
    <SvgTex :x="301" :y="97" t="*θ*" :size="16" />
    <SvgTex :x="340" :y="102" t="*ℓ*" :size="17" />
    <SvgTex :x="324" :y="216" t="*s*" :size="16" color="var(--c-hl)" />
    <SvgTex :x="bx + 8" :y="by + 44" t="*mg*" :size="15" color="var(--c-force)" />
    <text x="300" y="262" text-anchor="middle" style="font-size: 14px">単振り子</text>
  </svg>
</template>
