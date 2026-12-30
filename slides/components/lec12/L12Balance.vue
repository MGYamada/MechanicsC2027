<!-- 第12回：同じ物体が受ける力を地上と回転台で比較 -->
<template>
  <svg viewBox="0 0 420 312" class="fig" role="img" aria-label="同じ物体が受ける力を地上と回転台で比較">
    <g v-for="i in [0,1]" :key="i" :transform="'translate(0 '+(79+154*i)+')'">
      <circle cx="201" cy="0" r="69" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.6" />
      <circle cx="201" cy="0" r="5" class="dot" />
      <SvgTex :x="188" :y="25" t="O" anchor="middle" />
      <VecArrow :x1="258" :y1="0" :x2="211" :y2="0" color="var(--c-force)" :w="3.2" :head="11" />
      <SvgTex :x="235" :y="25" t="*f*" anchor="middle" color="var(--c-force)" />
      <template v-if="i === 0">
        <SvgTex :x="14" :y="5" t="地上" color="var(--slidev-theme-primary)" />
        <VecArrow :x1="258" :y1="0" :x2="258" :y2="-61" color="var(--c-vel)" :w="2.9" :head="11" />
        <SvgTex :x="275" :y="-48" t="**v**" color="var(--c-vel)" />
      </template>
      <template v-else>
        <SvgTex :x="14" :y="5" t="回転台" color="var(--slidev-theme-primary)" />
        <VecArrow :x1="258" :y1="0" :x2="305" :y2="0" color="var(--c-hl)" :w="3.2" :head="11" />
        <SvgTex :x="315" :y="6" t="*m*Ω^{2}*s*" color="var(--c-hl)" />
      </template>
      <circle cx="258" cy="0" r="6" class="dot" />
    </g>
  </svg>
</template>
