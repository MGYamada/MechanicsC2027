<!-- 第4回：ばねの力と変位の関係（F = −kx のグラフ） -->
<template>
  <svg viewBox="0 0 410 290" class="fig">
    <VecArrow :x1="30" :y1="145" :x2="398" :y2="145" :w="1.8" />
    <VecArrow :x1="205" :y1="278" :x2="205" :y2="14" :w="1.8" />
    <SvgTex :x="390" :y="166" t="*x*" />
    <SvgTex :x="216" :y="26" t="*F*" />
    <SvgTex :x="188" :y="163" t="O" />
    <line x1="60" y1="43" x2="350" y2="247" style="stroke: var(--c-force)" stroke-width="3" stroke-linecap="round" />
    <SvgTex :x="318" :y="204" t="傾き −*k*" :size="15" color="var(--c-force)" />
    <SvgTex :x="38" :y="204" t="*x* < 0：力は正の向き" :size="14" color="var(--c-sub)" />
    <SvgTex :x="232" :y="92" t="*x* > 0：力は負の向き" :size="14" color="var(--c-sub)" />
  </svg>
</template>
