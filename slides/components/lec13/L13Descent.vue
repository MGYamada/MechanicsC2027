<script setup lang="ts">
const arc = Array.from({length: 91}, (_, i) => {
  const t = Math.PI * i / 90
  return [42+99*(t-Math.sin(t)),42+99*(1-Math.cos(t))].join(' ')
}).join(' ')
</script>

<template>
  <svg class="fig" viewBox="0 0 414 301" role="img" aria-label="サイクロイドは直線よりも出発直後の傾斜が急で、早く速さを得る">
    <VecArrow :x1="42" :y1="42" :x2="390" :y2="42" color="var(--c-aux)" :w="1.6" />
    <VecArrow :x1="42" :y1="42" :x2="42" :y2="270" color="var(--c-aux)" :w="1.6" />
    <path d="M42 42L353 240" stroke="var(--c-ink)" stroke-width="2" fill="none" />
    <polyline :points="arc" stroke="var(--c-vel)" stroke-width="3" fill="none" />
    <circle cx="42" cy="42" r="5" class="dot" />
    <circle cx="353" cy="240" r="5" class="dot" />
    <text x="17" y="28">A</text><text x="367" y="249">B</text>
    <text x="224" y="135">最短の直線</text>
    <text x="120" y="250" style="fill:var(--c-vel)">サイクロイド</text>
    <SvgTex :x="394" :y="47" t="*x*" /><SvgTex :x="32" :y="288" t="*y*" />
  </svg>
</template>
