<!-- 第1回：速さの変化による Δv と、向きの変化による Δv -->
<script setup lang="ts">
import { arcPath } from '../../utils/plot'

const C = [660, 330]
const R = 250
function pt(deg: number) {
  const a = (deg * Math.PI) / 180
  return { x: C[0] + R * Math.cos(a), y: C[1] - R * Math.sin(a), tx: Math.sin(a), ty: Math.cos(a) }
}
const L = 80
const p1 = pt(112)
const p2 = pt(68)
const arc = arcPath(C[0], C[1], R, 127, 53)
const O = [610, 190]
const v1 = [O[0] + p1.tx * L, O[1] + p1.ty * L]
const v2 = [O[0] + p2.tx * L, O[1] + p2.ty * L]
</script>

<template>
  <svg viewBox="0 0 860 250" class="fig">
    <!-- (a) -->
    <text x="215" y="22" text-anchor="middle" style="font-size: 17px">(a) 直線上で速さが増す</text>
    <path class="aux" d="M30 88 L410 88" />
    <VecArrow :x1="60" :y1="88" :x2="125" :y2="88" color="var(--c-vel)" :w="2.8" />
    <VecArrow :x1="220" :y1="88" :x2="345" :y2="88" color="var(--c-vel)" :w="2.8" />
    <circle cx="60" cy="88" r="5" class="dot" />
    <circle cx="220" cy="88" r="5" class="dot" />
    <SvgTex :x="92" :y="72" t="**v**(*t*)" anchor="middle" color="var(--c-vel)" />
    <SvgTex :x="282" :y="72" t="**v**(*t*+Δ*t*)" anchor="middle" color="var(--c-vel)" />
    <VecArrow :x1="110" :y1="172" :x2="175" :y2="172" color="var(--c-vel)" />
    <VecArrow :x1="175" :y1="172" :x2="235" :y2="172" color="var(--c-acc)" :w="2.8" />
    <VecArrow :x1="110" :y1="202" :x2="235" :y2="202" color="var(--c-vel)" />
    <SvgTex :x="142" :y="158" t="**v**(*t*)" anchor="middle" color="var(--c-vel)" :size="15" />
    <SvgTex :x="205" :y="158" t="Δ**v**" anchor="middle" color="var(--c-acc)" />
    <SvgTex :x="172" :y="226" t="**v**(*t*+Δ*t*)" anchor="middle" color="var(--c-vel)" :size="15" />
    <SvgTex :x="262" :y="192" t="Δ**v** は **v** と平行" color="var(--c-acc)" :size="15" />

    <!-- (b) -->
    <text x="660" y="22" text-anchor="middle" style="font-size: 17px">(b) 速さ一定で向きが変わる</text>
    <path class="aux" :d="arc" />
    <VecArrow :x1="p1.x" :y1="p1.y" :x2="p1.x + p1.tx * L" :y2="p1.y + p1.ty * L" color="var(--c-vel)" :w="2.8" />
    <VecArrow :x1="p2.x" :y1="p2.y" :x2="p2.x + p2.tx * L" :y2="p2.y + p2.ty * L" color="var(--c-vel)" :w="2.8" />
    <circle :cx="p1.x" :cy="p1.y" r="5" class="dot" />
    <circle :cx="p2.x" :cy="p2.y" r="5" class="dot" />
    <SvgTex :x="p1.x + 22" :y="p1.y - 28" t="**v**(*t*)" anchor="middle" color="var(--c-vel)" />
    <SvgTex :x="p2.x + 62" :y="p2.y + 2" t="**v**(*t*+Δ*t*)" anchor="middle" color="var(--c-vel)" />
    <VecArrow :x1="O[0]" :y1="O[1]" :x2="v1[0]" :y2="v1[1]" color="var(--c-vel)" />
    <VecArrow :x1="O[0]" :y1="O[1]" :x2="v2[0]" :y2="v2[1]" color="var(--c-vel)" />
    <VecArrow :x1="v1[0]" :y1="v1[1]" :x2="v2[0]" :y2="v2[1]" color="var(--c-acc)" :w="2.8" />
    <SvgTex :x="O[0] + 30" :y="O[1] - 24" t="**v**(*t*)" anchor="middle" color="var(--c-vel)" :size="15" />
    <SvgTex :x="O[0] + 28" :y="O[1] + 38" t="**v**(*t*+Δ*t*)" anchor="middle" color="var(--c-vel)" :size="15" />
    <SvgTex :x="v1[0] + 10" :y="O[1] + 6" t="Δ**v** は曲がる側を向く" color="var(--c-acc)" :size="15" />
  </svg>
</template>
