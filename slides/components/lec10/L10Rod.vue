<!-- 第10回：細い棒の質量要素と回転軸の位置 -->
<script setup lang="ts">
defineProps<{ mode: 'element' | 'axes' | 'end' }>()
</script>

<template>
  <svg viewBox="0 0 420 275" class="fig" role="img" aria-label="細い棒の質量要素と回転軸の位置">
    <template v-if="mode === 'axes'">
      <g v-for="i in [0,1]" :key="i" :transform="'translate(0,'+i*139+')'">
        <rect x="45" y="65" width="330" height="24" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
        <circle :cx="i ? 45 : 210" cy="77" r="6.5" fill="var(--slidev-theme-primary)" />
        <RotationArrow :x="i ? 45 : 210" :y="77" :r="45" :from="29" :to="151" />
        <text x="279" y="50" style="font-size: 16px">{{ i ? '端を通る軸' : '重心軸' }}</text>
        <SvgTex :x="210" :y="117" t="G" anchor="middle" />
      </g>
    </template>
    <template v-else>
      <rect x="49" y="119" width="306" height="26" fill="#dfe7f1" stroke="var(--c-ink)" stroke-width="2" />
      <circle cx="202" cy="132" r="6" fill="var(--c-hl)" />
      <SvgTex :x="202" :y="105" t="G" anchor="middle" />
      <path d="M49 204V220M49 212H355M355 204V220" fill="none" stroke="var(--c-aux)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
      <SvgTex :x="202" :y="242" t="*ℓ*" anchor="middle" />
      <template v-if="mode === 'element'">
        <rect x="289" y="119" width="12" height="26" fill="#f5c878" stroke="var(--c-hl)" stroke-width="1.5" />
        <SvgTex :x="295" :y="96" t="d*m*" anchor="middle" color="var(--c-hl)" />
        <path d="M295 146V182M202 146V182" class="aux" />
        <VecArrow :x1="202" :y1="173" :x2="295" :y2="173" :w="1.6" :head="9" />
        <SvgTex :x="249" :y="162" t="*x*" anchor="middle" />
        <SvgTex :x="49" :y="170" t="−*ℓ*/2" anchor="middle" />
        <SvgTex :x="356" :y="170" t="*ℓ*/2" anchor="middle" />
      </template>
      <template v-else>
        <circle cx="49" cy="132" r="6" fill="var(--slidev-theme-primary)" />
        <SvgTex :x="49" :y="108" t="O" anchor="middle" color="var(--slidev-theme-primary)" />
        <path d="M49 156V174M49 165H202M202 156V174" fill="none" stroke="var(--c-ink)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
        <SvgTex :x="125" :y="188" t="*d* = *ℓ*/2" anchor="middle" />
        <RotationArrow :x="49" :y="132" :r="49" :from="20" :to="65" />
      </template>
    </template>
  </svg>
</template>
