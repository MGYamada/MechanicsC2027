<!-- 第1回：基底ベクトルと成分 -->
<template>
  <svg viewBox="0 0 400 310" class="fig">
    <VecArrow :x1="70" :y1="265" :x2="388" :y2="265" :w="1.8" />
    <VecArrow :x1="70" :y1="265" :x2="70" :y2="22" :w="1.8" />
    <SvgTex :x="380" :y="287" t="*x*" />
    <SvgTex :x="50" :y="30" t="*y*" />
    <SvgTex :x="50" :y="287" t="O" />
    <path class="aux" d="M300 265 L300 95 L70 95" />
    <VecArrow :x1="70" :y1="265" :x2="300" :y2="95" color="var(--c-acc)" :w="2.8" />
    <VecArrow :x1="70" :y1="265" :x2="132" :y2="265" color="var(--slidev-theme-primary)" :w="4" :head="14" />
    <VecArrow :x1="70" :y1="265" :x2="70" :y2="203" color="var(--slidev-theme-primary)" :w="4" :head="14" />
    <SvgTex :x="104" :y="290" t="**e**_{x}" anchor="middle" color="var(--slidev-theme-primary)" />
    <SvgTex :x="42" :y="240" t="**e**_{y}" anchor="middle" color="var(--slidev-theme-primary)" />
    <SvgTex :x="300" :y="290" t="*A*_{x}" anchor="middle" />
    <SvgTex :x="60" :y="101" t="*A*_{y}" anchor="end" />
    <SvgTex :x="166" :y="166" t="**A**" color="var(--c-acc)" :size="19" />
  </svg>
</template>
