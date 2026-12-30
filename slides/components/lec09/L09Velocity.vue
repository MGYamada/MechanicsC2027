<!-- 第9回：重心速度と相対速度のベクトル和 -->
<template>
  <svg viewBox="0 0 420 267" class="fig" role="img" aria-label="重心速度と相対速度のベクトル和">
    <path d="M54 222L151 65H354" class="aux" />
    <VecArrow :x1="54" :y1="222" :x2="257" :y2="222" color="var(--c-hl)" :w="3" :head="11" />
    <VecArrow :x1="257" :y1="222" :x2="354" :y2="65" color="var(--c-vel)" :w="3" :head="11" />
    <VecArrow :x1="54" :y1="222" :x2="354" :y2="65" :w="3" :head="11" />
    <circle cx="54" cy="222" r="5" class="dot" />
    <SvgTex :x="157" :y="251" t="**v**_{\rm G}" anchor="middle" color="var(--c-hl)" />
    <SvgTex :x="321" :y="154" t="**u**_{i}" color="var(--c-vel)" />
    <SvgTex :x="183" :y="135" t="**v**_{i}" anchor="middle" />
  </svg>
</template>
