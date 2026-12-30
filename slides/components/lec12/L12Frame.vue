<!-- 第12回：並進する原点と物体の位置ベクトル -->
<template>
  <svg viewBox="0 0 420 290" class="fig" role="img" aria-label="並進する原点と物体の位置ベクトル">
    <VecArrow :x1="52" :y1="243" :x2="398" :y2="243" :w="1.7" :head="11" />
    <VecArrow :x1="52" :y1="243" :x2="52" :y2="34" :w="1.7" :head="11" />
    <VecArrow :x1="191" :y1="176" :x2="398" :y2="176" color="var(--slidev-theme-primary)" :w="1.7" :head="11" />
    <VecArrow :x1="191" :y1="176" :x2="191" :y2="19" color="var(--slidev-theme-primary)" :w="1.7" :head="11" />
    <SvgTex :x="31" :y="262" t="O" anchor="middle" />
    <SvgTex :x="184" :y="200" t="O^{′}" anchor="middle" color="var(--slidev-theme-primary)" />
    <SvgTex :x="390" :y="265" t="*x*" anchor="middle" />
    <SvgTex :x="390" :y="198" t="*x*^{′}" anchor="middle" color="var(--slidev-theme-primary)" />
    <SvgTex :x="31" :y="45" t="*y*" anchor="middle" />
    <SvgTex :x="170" :y="31" t="*y*^{′}" anchor="middle" color="var(--slidev-theme-primary)" />
    <VecArrow :x1="52" :y1="243" :x2="191" :y2="176" color="var(--c-hl)" :w="2.5" :head="11" />
    <VecArrow :x1="191" :y1="176" :x2="321" :y2="58" color="var(--slidev-theme-primary)" :w="2.5" :head="11" />
    <VecArrow :x1="52" :y1="243" :x2="321" :y2="58" :w="2.3" :head="11" />
    <VecArrow :x1="191" :y1="176" :x2="281" :y2="215" color="var(--c-acc)" :w="2.8" :head="11" />
    <circle cx="321" cy="58" r="6" class="dot" />
    <SvgTex :x="333" :y="57" t="P" />
    <SvgTex :x="129" :y="236" t="**R**" anchor="middle" color="var(--c-hl)" />
    <SvgTex :x="134" :y="161" t="**r**" anchor="middle" />
    <SvgTex :x="279" :y="129" t="**r**^{′}" anchor="middle" color="var(--slidev-theme-primary)" />
    <SvgTex :x="293" :y="221" t="**A**" color="var(--c-acc)" />
  </svg>
</template>
