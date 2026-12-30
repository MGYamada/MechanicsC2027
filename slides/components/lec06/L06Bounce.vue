<!-- 第6回：壁に当たる前後の運動量とその差 -->
<template>
  <svg viewBox="0 0 420 282" class="fig" role="img" aria-label="壁に当たる前後の運動量とその差">
    <path d="M364 20V174" fill="none" stroke="var(--c-ink)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
    <path v-for="i in 10" :key="i" :d="'M364 ' + 15*i + 'l12 12'" stroke="var(--c-aux)" />
    <SvgTex :x="12" :y="58" t="衝突前" :size="16" />
    <SvgTex :x="12" :y="149" t="衝突後" :size="16" />
    <circle cx="194" cy="52" r="15" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
    <circle cx="217" cy="143" r="15" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
    <VecArrow :x1="211" :y1="52" :x2="331" :y2="52" color="var(--c-vel)" :w="3" :head="11" />
    <VecArrow :x1="200" :y1="143" :x2="80" :y2="143" color="var(--c-vel)" :w="3" :head="11" />
    <SvgTex :x="272" :y="38" t="+*mv*" anchor="middle" color="var(--c-vel)" />
    <SvgTex :x="140" :y="129" t="−*mv*" anchor="middle" color="var(--c-vel)" />
    <path d="M20 195H400" class="aux" />
    <VecArrow :x1="330" :y1="240" :x2="90" :y2="240" color="var(--c-acc)" :w="3" :head="11" />
    <SvgTex :x="210" :y="229" t="Δ*p*_{x} = −2*mv*" anchor="middle" color="var(--c-acc)" />
  </svg>
</template>
