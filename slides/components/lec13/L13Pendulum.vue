<!-- 第13回：単振り子の拘束、仮想変位、力とエネルギー -->
<script setup lang="ts">
import { arcPath } from '../../utils/plot'

defineProps<{ mode: 'forces' | 'angle' | 'moving' | 'virtual' | 'virtualWork' | 'height' | 'tangent' }>()
const orbit = arcPath(133, 65, 180, -123, -15)
</script>

<template>
  <svg viewBox="0 0 420 316" class="fig" role="img" aria-label="単振り子の拘束、仮想変位、力とエネルギー">
    <path :d="orbit" class="aux" />
    <template v-if="mode === 'forces' || mode === 'angle'">
      <VecArrow :x1="45" :y1="65" :x2="395" :y2="65" :w="1.7" :head="11" />
      <VecArrow :x1="133" :y1="273" :x2="133" :y2="10" :w="1.7" :head="11" />
      <SvgTex :x="393" :y="89" t="*x*" anchor="middle" />
      <SvgTex :x="116" :y="23" t="*y*" anchor="middle" />
      <SvgTex :x="114" :y="88" t="O" anchor="middle" />
    </template>
    <template v-else>
      <path d="M133 65V262" class="aux" />
      <template v-if="mode === 'moving' || mode === 'virtual'">
        <path d="M25 48H389" fill="none" stroke="var(--c-aux)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
        <rect x="111" y="48" width="44" height="17" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
        <VecArrow :x1="37" :y1="26" :x2="130" :y2="26" :w="1.6" :head="9" />
        <SvgTex :x="82" :y="17" t="*X*(*t*)" anchor="middle" />
      </template>
      <template v-else>
        <path d="M73 65H193" fill="none" stroke="var(--c-aux)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
      </template>
    </template>
    <path d="M133 65L241 209" class="curve" />
    <circle cx="133" cy="65" r="5" class="dot" />
    <path d="M133 129A64 64 0 0 0 171.4 116.2" fill="none" stroke="var(--c-ink)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" />
    <SvgTex :x="160" :y="153" t="*θ*" anchor="middle" />
    <SvgTex :x="213" :y="135" t="*ℓ*" anchor="middle" />
    <template v-if="mode === 'angle'">
      <path d="M241 65V209H133" class="aux" />
      <SvgTex :x="188" :y="50" t="*ℓ* sin *θ*" anchor="middle" color="var(--slidev-theme-primary)" />
      <path d="M241 209H347" class="aux" />
      <path d="M322 65H338M330 65V209M322 209H338" fill="none" stroke="var(--slidev-theme-primary)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" />
      <SvgTex :x="344" :y="141" t="*ℓ* cos *θ*" color="var(--slidev-theme-primary)" />
      <SvgTex :x="260" :y="240" t="(*x*, *y*)" anchor="middle" />
    </template>
    <template v-if="mode === 'forces' || mode === 'virtualWork'">
      <VecArrow :x1="241" :y1="209" :x2="193" :y2="145" color="var(--c-force)" :w="3.8" :head="11" />
      <SvgTex :x="240" :y="175" t="**T**" color="var(--c-force)" />
    </template>
    <template v-if="mode === 'forces'">
      <VecArrow :x1="241" :y1="209" :x2="241" :y2="299" color="var(--c-force)" :w="3.2" :head="11" />
      <SvgTex :x="254" :y="287" t="*mg*" color="var(--c-force)" />
    </template>
    <template v-if="mode === 'moving'">
      <VecArrow :x1="155" :y1="56" :x2="225" :y2="56" color="var(--c-hl)" :w="3" :head="11" />
      <SvgTex :x="192" :y="42" t="支点の速度" anchor="middle" color="var(--c-hl)" />
      <VecArrow :x1="241" :y1="209" :x2="311" :y2="209" color="var(--c-hl)" :w="3" :head="11" />
      <VecArrow :x1="241" :y1="209" :x2="321" :y2="149" color="var(--c-vel)" :w="3" :head="11" />
      <VecArrow :x1="321" :y1="149" :x2="391" :y2="149" color="var(--c-hl)" :w="1.8" :head="9" dash="5 4" />
      <VecArrow :x1="311" :y1="209" :x2="391" :y2="149" color="var(--c-vel)" :w="1.8" :head="9" dash="5 4" />
      <VecArrow :x1="241" :y1="209" :x2="391" :y2="149" color="var(--slidev-theme-primary)" :w="3.2" :head="11" />
      <SvgTex :x="323" :y="129" t="接線方向" anchor="middle" color="var(--c-vel)" />
      <SvgTex :x="394" :y="132" t="**v**" anchor="middle" color="var(--slidev-theme-primary)" />
    </template>
    <template v-if="mode === 'virtual' || mode === 'virtualWork'">
      <path d="M232 197L244 188L253 200" fill="none" stroke="var(--c-aux)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" />
      <VecArrow :x1="241" :y1="209" :x2="341" :y2="134" color="var(--c-vel)" :w="3" :head="11" />
      <SvgTex :x="354" :y="134" t="*δ***r**" color="var(--c-vel)" />
      <template v-if="mode === 'virtual'">
        <SvgTex :x="219" :y="34" t="時刻を固定" anchor="middle" color="var(--c-sub)" :size="17" />
        <SvgTex :x="134" :y="302" t="支点の位置は変わらない" anchor="middle" color="var(--c-sub)" :size="17" />
      </template>
    </template>
    <template v-if="mode === 'height'">
      <path d="M80 245H362M241 209H362" class="aux" />
      <path d="M333 209V245M324 209H342M324 245H342" fill="none" stroke="var(--c-hl)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" />
      <circle cx="133" cy="245" r="8" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="2" />
      <SvgTex :x="132" :y="279" t="最下点" anchor="middle" />
      <SvgTex :x="351" :y="234" t="*h*" color="var(--c-hl)" />
    </template>
    <template v-if="mode === 'tangent'">
      <VecArrow :x1="241" :y1="209" :x2="241" :y2="299" color="var(--c-force)" :w="3.1" :head="11" />
      <VecArrow :x1="241" :y1="209" :x2="197.8" :y2="241.4" color="var(--c-hl)" :w="3.3" :head="11" />
      <path d="M197.8 241.4L241 299" class="aux" />
      <SvgTex :x="256" :y="292" t="*mg*" color="var(--c-force)" />
      <SvgTex :x="200" :y="276" t="*mg* sin *θ*" anchor="end" color="var(--c-hl)" />
    </template>
    <circle cx="241" cy="209" r="8" fill="var(--slidev-theme-primary)" />
  </svg>
</template>
