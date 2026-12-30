<!-- 第13回：単振り子の両端と最下点でのラグランジアン -->
<script setup lang="ts">
import { arcPath } from '../../utils/plot'
</script>

<template>
  <svg viewBox="0 0 420 310" class="fig" role="img" aria-label="単振り子の両端と最下点でのラグランジアン">
    <path d="M149 34H271" fill="none" stroke="var(--c-aux)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" />
    <path :d="arcPath(210,34,184,-150,-30)" class="aux" />
    <path d="M210 34V218" class="aux" />
    <path d="M50.65 126L210 34L369.35 126" class="curve" />
    <path d="M210 90A56 56 0 0 0 258.5 62" fill="none" stroke="var(--c-ink)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
    <SvgTex :x="253" :y="102" t="*θ*_{0}" anchor="middle" />
    <circle cx="210" cy="34" r="5" class="dot" />
    <circle cx="50.65" cy="126" r="9" fill="var(--slidev-theme-primary)" />
    <circle cx="369.35" cy="126" r="9" fill="var(--slidev-theme-primary)" />
    <circle cx="210" cy="218" r="9" fill="var(--c-hl)" />
    <SvgTex :x="49" :y="185" t="*L* = −*E*" anchor="middle" color="var(--slidev-theme-primary)" />
    <SvgTex :x="371" :y="185" t="*L* = −*E*" anchor="middle" color="var(--slidev-theme-primary)" />
    <SvgTex :x="210" :y="255" t="*L* = *E*" anchor="middle" color="var(--c-hl)" />
    <SvgTex :x="210" :y="295" t="最下点" anchor="middle" color="var(--c-sub)" />
  </svg>
</template>
