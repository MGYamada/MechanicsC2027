<!-- 第10回：固定軸と質点の軸からの垂直距離 -->
<script setup lang="ts">
defineProps<{ mode: 'axis' | 'distance' | 'element' | 'momentum' }>()
</script>

<template>
  <svg viewBox="0 0 420 322" class="fig" role="img" aria-label="固定軸と質点の軸からの垂直距離">
    <template v-if="mode === 'axis'">
      <path d="M100 72L308 126V284L100 230Z" fill="var(--c-box-bg)" stroke="var(--slidev-theme-primary)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" />
      <path d="M100 72L351 72V230L100 230" class="aux" />
      <path d="M351 72Q347 108 308 126M351 230Q347 266 308 284" class="aux" />
      <VecArrow :x1="100" :y1="282" :x2="100" :y2="14" :w="2.3" :head="11" />
      <SvgTex :x="80" :y="25" t="*z*" anchor="middle" />
      <circle cx="100" cy="72" r="5" class="dot" />
      <circle cx="100" cy="230" r="5" class="dot" />
      <circle cx="308" cy="126" r="6" fill="var(--slidev-theme-primary)" />
      <circle cx="308" cy="284" r="6" fill="var(--slidev-theme-primary)" />
      <path d="M170 72Q169 83 161 88" fill="none" stroke="var(--c-ink)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" />
      <SvgTex :x="197" :y="90" t="*θ*" anchor="middle" />
      <SvgTex :x="226" :y="43" t="基準の姿勢" color="var(--c-sub)" :size="16" />
      <SvgTex :x="192" :y="200" t="回転後" anchor="middle" color="var(--slidev-theme-primary)" :size="17" />
    </template>
    <template v-else-if="mode === 'momentum'">
      <circle cx="165" cy="155" r="118" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.7" />
      <circle cx="165" cy="155" r="10" fill="white" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="165" cy="155" r="3" class="dot" />
      <VecArrow :x1="176" :y1="155" :x2="277" :y2="155" :w="1.8" :head="11" />
      <SvgTex :x="225" :y="141" t="*s*_{i}" anchor="middle" />
      <path d="M267 155V139H283" fill="none" stroke="var(--c-aux)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
      <VecArrow :x1="283" :y1="155" :x2="283" :y2="43" color="var(--c-vel)" :w="3" :head="11" />
      <circle cx="283" cy="155" r="6" class="dot" />
      <SvgTex :x="298" :y="53" t="*m*_{i}**v**_{i}" color="var(--c-vel)" />
      <SvgTex :x="299" :y="165" t="*m*_{i}" />
      <SvgTex :x="165" :y="187" t="*z* 軸" anchor="middle" />
      <SvgTex :x="204" :y="310" t="正の *z* 軸側から見た図" anchor="middle" color="var(--c-sub)" :size="16" />
    </template>
    <template v-else>
      <path d="M81 109C81 53 258 45 339 103Q401 180 336 234C273 282 78 241 81 198Z" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.5" />
      <VecArrow :x1="165" :y1="300" :x2="165" :y2="14" :w="2" :head="11" />
      <SvgTex :x="145" :y="20" t="*z*" anchor="middle" />
      <circle cx="165" cy="252" r="4" class="dot" />
      <SvgTex :x="147" :y="269" t="O" anchor="middle" />
      <path d="M165 155H314" class="aux" />
      <path d="M165 143H177V155" fill="none" stroke="var(--c-aux)" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" />
      <circle cx="165" cy="155" r="4" class="dot" />
      <template v-if="mode === 'element'">
        <path d="M299 147L318 140L329 155L310 169L299 164Z" fill="#adcbea" stroke="var(--slidev-theme-primary)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" />
        <SvgTex :x="315" :y="129" t="d*m*" anchor="middle" color="var(--slidev-theme-primary)" />
        <SvgTex :x="237" :y="138" t="*s*" anchor="middle" />
      </template>
      <template v-else>
        <VecArrow :x1="165" :y1="252" :x2="314" :y2="155" :w="2" :head="11" />
        <circle cx="314" cy="155" r="6" fill="var(--slidev-theme-primary)" />
        <SvgTex :x="326" :y="172" t="*m*_{i}" />
        <SvgTex :x="236" :y="138" t="*s*_{i}" anchor="middle" />
        <SvgTex :x="256" :y="223" t="**r**_{i}" anchor="middle" />
      </template>
    </template>
  </svg>
</template>
