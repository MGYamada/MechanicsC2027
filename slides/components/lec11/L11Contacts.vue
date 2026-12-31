<script setup lang="ts">
defineProps<{ ball?: boolean }>()
</script>

<template>
  <svg class="fig" viewBox="0 0 420 320" role="img" :aria-label="ball ? '球の中心から上に高さhの位置に水平な力積を加える' : '棒には重力、壁と床の抗力、壁向きの静止摩擦力が働く'">
    <Ground :x1="14" :x2="403" :y="282" />
    <g v-if="ball">
      <circle cx="234" cy="161" r="121" fill="#eef4fb" stroke="var(--c-ink)" stroke-width="2" />
      <path d="M74 161H368M234 161V282M110 90H302" class="aux" />
      <VecArrow :x1="15" :y1="90" :x2="136" :y2="90" color="var(--c-force)" :w="4" />
      <path d="M91 90V161M84 90H98M84 161H98" stroke="var(--c-ink)" stroke-width="1.5" />
      <circle cx="234" cy="161" r="4" class="dot" />
      <circle cx="234" cy="282" r="5" fill="var(--c-hl)" />
      <SvgTex :x="54" :y="76" t="*J*" color="var(--c-force)" />
      <SvgTex :x="65" :y="131" t="*h*" />
      <SvgTex :x="246" :y="225" t="*R*" />
      <text x="244" y="151">G</text><text x="225" y="313">C</text>
    </g>
    <g v-else>
      <path d="M312 10V282" class="curve" />
      <path d="M88 282L312 46" stroke="var(--c-ink)" stroke-width="7" />
      <path d="M158 282A70 70 0 0 0 136 231" fill="none" stroke="var(--c-sub)" stroke-width="1.6" />
      <SvgTex :x="165" :y="255" t="*θ*" />
      <VecArrow :x1="88" :y1="282" :x2="88" :y2="165" color="var(--c-force)" :w="3" />
      <VecArrow :x1="88" :y1="282" :x2="144" :y2="282" color="var(--c-force)" :w="3" />
      <VecArrow :x1="312" :y1="46" :x2="256" :y2="46" color="var(--c-force)" :w="3" />
      <VecArrow :x1="200" :y1="164" :x2="200" :y2="281" color="var(--c-force)" :w="3" />
      <text x="62" y="275">A</text><text x="327" y="52">B</text>
      <SvgTex :x="66" :y="152" t="*N*" /><SvgTex :x="134" :y="311" t="*f*" />
      <SvgTex :x="259" :y="31" t="*H*" /><SvgTex :x="211" :y="226" t="*Mg*" />
    </g>
  </svg>
</template>
