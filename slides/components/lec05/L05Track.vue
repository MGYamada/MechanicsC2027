<!-- 第5回：なめらかな曲面を、高さ h の位置からすべり降りる物体（垂直抗力は速度に垂直） -->
<script setup lang="ts">
import type { Pt } from '../../utils/plot'
import { bez, bezPath, bezTan } from '../../utils/plot'

const P: Pt[] = [[70, 66], [180, 66], [190, 232], [330, 232]]
const track = `M44 66 L70 66 ${bezPath(P).replace('M', 'L')} L404 232`
const R = 9
const pm = bez(P, 0.5)
const t = bezTan(P, 0.5)
const n: Pt = [t[1], -t[0]]
const cm: Pt = [pm[0] + n[0] * R, pm[1] + n[1] * R]
const sq = `M${cm[0] + n[0] * 20} ${cm[1] + n[1] * 20} L${cm[0] + n[0] * 20 + t[0] * 9} ${cm[1] + n[1] * 20 + t[1] * 9} L${cm[0] + n[0] * 11 + t[0] * 9} ${cm[1] + n[1] * 11 + t[1] * 9}`
</script>

<template>
  <svg viewBox="0 0 420 262" class="fig">
    <path class="aux" d="M20 232 L190 232" />
    <VecArrow :x1="30" :y1="149" :x2="30" :y2="66" :w="1.4" :head="9" color="var(--c-sub)" />
    <VecArrow :x1="30" :y1="149" :x2="30" :y2="232" :w="1.4" :head="9" color="var(--c-sub)" />
    <SvgTex :x="8" :y="155" t="*h*" />
    <path :d="track" fill="none" style="stroke: var(--c-ink)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />

    <circle cx="58" :cy="66 - R" :r="R" fill="none" class="aux" />
    <text x="58" y="40" text-anchor="middle" style="font-size: 13px; fill: var(--c-sub)">静かに放す</text>

    <path :d="sq" fill="none" style="stroke: var(--c-aux)" stroke-width="1.2" />
    <VecArrow :x1="cm[0]" :y1="cm[1]" :x2="cm[0] + n[0] * 52" :y2="cm[1] + n[1] * 52" color="var(--c-force)" :w="3" />
    <VecArrow :x1="cm[0]" :y1="cm[1]" :x2="cm[0]" :y2="cm[1] + 42" color="var(--c-force)" :w="3" />
    <VecArrow :x1="cm[0]" :y1="cm[1]" :x2="cm[0] + t[0] * 54" :y2="cm[1] + t[1] * 54" color="var(--c-vel)" :w="3" />
    <circle :cx="cm[0]" :cy="cm[1]" :r="R" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
    <text :x="cm[0] + n[0] * 52 + 6" :y="cm[1] + n[1] * 52 + 2" style="font-size: 13px; fill: var(--c-force)">垂直抗力</text>
    <SvgTex :x="cm[0] - 8" :y="cm[1] + 48" t="*m***g**" anchor="end" :size="16" color="var(--c-force)" />
    <SvgTex :x="cm[0] + t[0] * 54 + 8" :y="cm[1] + t[1] * 54 + 6" t="**v**" color="var(--c-vel)" />

    <circle cx="340" :cy="232 - R" :r="R" fill="#dfe7f1" style="stroke: var(--c-ink)" stroke-width="2" />
    <VecArrow :x1="352" :y1="232 - R" :x2="404" :y2="232 - R" color="var(--c-vel)" :w="3" />
    <SvgTex :x="378" :y="210" t="*v*" anchor="middle" color="var(--c-vel)" />
  </svg>
</template>
