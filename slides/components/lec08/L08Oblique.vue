<template>
  <svg class="fig" viewBox="0 0 410 280" role="img" aria-label="球1と球2の中心を結ぶ法線と接線。力積は法線に沿って反対向きに働く">
    <path d="M204 15V258M12 153H399" class="aux" />
    <circle v-for="x in [139,269]" :key="x" :cx="x" cy="153" r="65" fill="#dfe7f1" fill-opacity=".7" stroke="var(--c-ink)" stroke-width="2" />
    <VecArrow :x1="204" :y1="62" :x2="350" :y2="62" />
    <VecArrow :x1="204" :y1="62" :x2="204" :y2="8" />
    <text x="360" y="68">法線</text><text x="158" y="24">接線</text>
    <g v-for="(x,j) in [139,269]" :key="x">
      <text :x="x-5" y="186">{{ j+1 }}</text>
      <VecArrow :x1="x" :y1="153" :x2="x+(j?94:-94)" :y2="153" color="var(--c-force)" :w="3" />
      <SvgTex :x="j?349:32" :y="137" :t="j?'+*J*':'−*J*'" color="var(--c-force)" />
    </g>
    <VecArrow :x1="139" :y1="153" :x2="187" :y2="70" color="var(--c-vel)" :w="3" />
    <VecArrow :x1="269" :y1="153" :x2="246" :y2="231" color="var(--c-vel)" :w="3" />
    <text x="28" y="265" style="fill:var(--c-vel)">衝突直前の速度</text>
    <text x="272" y="265" style="fill:var(--c-force)">力積</text>
  </svg>
</template>
