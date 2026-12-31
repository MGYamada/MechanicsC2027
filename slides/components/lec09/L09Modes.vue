<script setup lang="ts">
import { springPath } from '../../utils/plot'
</script>

<template>
  <svg class="fig" viewBox="0 0 420 300" role="img" aria-label="両端固定のばねと二質点。同相では中央のばねは自然長、逆相では伸縮する">
    <g v-for="(dx,i) in [0,30,-30]" :key="i" :transform="'translate(0 '+(i*102)+')'">
      <text x="12" y="18">{{ ['平衡','同相','逆相'][i] }}</text>
      <path d="M15 30V89M405 30V89" class="curve" />
      <path v-for="(s,j) in [[15,i?150:120],[i?190:160,260+dx],[300+dx,405]]" :key="j"
        :d="springPath(s[0],60,s[1],60,6,7,5)" fill="none" :stroke="j===1?'var(--c-hl)':'var(--c-sub)'" stroke-width="2" />
      <g v-for="(x,j) in [140,280]" :key="j">
        <path :d="'M'+x+' 28V92'" class="aux" />
        <rect :x="x-20+(j?dx:i?30:0)" y="40" width="40" height="40" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
        <SvgTex :x="x+(j?dx:i?30:0)" :y="66" t="*m*" anchor="middle" />
        <VecArrow v-if="i" :x1="x" :x2="x+(j?dx:30)" :y1="24" :y2="24" color="var(--c-vel)" :head="9" />
      </g>
    </g>
    <SvgTex v-for="(x,i) in [68,210,352]" :key="x" :x="x" :y="39" :t="i===1?'*k*_{c}':'*k*'" anchor="middle" />
  </svg>
</template>
