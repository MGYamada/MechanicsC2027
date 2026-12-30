<!-- 第6回：原点と運動量の向きから決まる角運動量 -->
<script setup lang="ts">
defineProps<{ mode: 'momentum' | 'line' | 'parallel' | 'tangent' | 'central' | 'gravity' }>()
</script>

<template>
  <svg viewBox="0 0 420 288" class="fig" role="img" aria-label="原点と運動量の向きから決まる角運動量">
    <template v-if="mode === 'momentum'">
      <VecArrow :x1="58" :y1="228" :x2="238" :y2="228" :w="2.6" :head="11" />
      <path d="M238 228H388M334 100H238" class="aux" />
      <VecArrow :x1="238" :y1="228" :x2="334" :y2="100" color="var(--c-vel)" :w="3" :head="11" />
      <VecArrow :x1="238" :y1="228" :x2="238" :y2="100" color="var(--c-vel)" :w="2" :head="10" dash="5 4" />
      <path d="M238 215h13v13M279 228A41 41 0 0 0 262.6 195.2" fill="none" stroke="var(--c-ink)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
      <circle cx="238" cy="228" r="5" class="dot" />
      <circle cx="58" cy="228" r="4" class="dot" />
      <SvgTex :x="58" :y="253" t="O" anchor="middle" />
      <SvgTex :x="146" :y="255" t="**r**" anchor="middle" />
      <SvgTex :x="224" :y="168" t="*p*_{⊥}" anchor="end" color="var(--c-vel)" />
      <SvgTex :x="346" :y="105" t="**p**" color="var(--c-vel)" />
      <SvgTex :x="291" :y="208" t="*θ*" anchor="middle" />
      <SvgTex :x="198" :y="46" t="*L* = *r p*_{⊥}" anchor="middle" color="var(--slidev-theme-primary)" />
    </template>
    <template v-else-if="mode === 'line'">
      <path d="M24 93H402M90 93V236" class="aux" />
      <path d="M90 107h14v-14" fill="none" stroke="var(--c-aux)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" />
      <VecArrow :x1="90" :y1="236" :x2="280" :y2="93" :w="2.6" :head="11" />
      <VecArrow :x1="280" :y1="93" :x2="385" :y2="93" color="var(--c-vel)" :w="3" :head="11" />
      <circle cx="280" cy="93" r="6" class="dot" />
      <circle cx="90" cy="236" r="4" class="dot" />
      <SvgTex :x="90" :y="261" t="O" anchor="middle" />
      <SvgTex :x="74" :y="171" t="*b*" anchor="middle" />
      <SvgTex :x="203" :y="178" t="**r**" anchor="middle" />
      <SvgTex :x="337" :y="78" t="**p**" anchor="middle" color="var(--c-vel)" />
      <SvgTex :x="210" :y="37" t="軌道" anchor="middle" color="var(--c-sub)" :size="16" />
    </template>
    <template v-else-if="mode === 'parallel'">
      <path d="M38 225H156L300 67H182Z" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" />
      <path d="M38 225L265 67L383 67L156 225" class="aux" />
      <VecArrow :x1="38" :y1="225" :x2="182" :y2="67" :w="2.6" :head="11" />
      <VecArrow :x1="38" :y1="225" :x2="265" :y2="67" :w="2" :head="10" dash="5 4" />
      <VecArrow :x1="182" :y1="67" :x2="300" :y2="67" color="var(--c-vel)" :w="3" :head="11" />
      <VecArrow :x1="182" :y1="31" :x2="265" :y2="31" color="var(--c-hl)" :w="2.6" :head="11" />
      <path d="M182 67V31M265 67V31" class="aux" />
      <SvgTex :x="38" :y="250" t="O" anchor="middle" />
      <SvgTex :x="90" :y="142" t="**r**" anchor="middle" />
      <SvgTex :x="288" :y="56" t="**p**" anchor="middle" color="var(--c-vel)" />
      <SvgTex :x="222" :y="20" t="**v** d*t*" anchor="middle" color="var(--c-hl)" />
      <SvgTex :x="205" :y="266" t="底辺も高さも同じ" anchor="middle" color="var(--c-sub)" :size="16" />
    </template>
    <template v-else-if="mode === 'gravity'">
      <VecArrow :x1="145" :y1="181" :x2="145" :y2="22" :w="1.7" :head="11" />
      <VecArrow :x1="145" :y1="181" :x2="378" :y2="181" :w="1.7" :head="11" />
      <VecArrow :x1="145" :y1="181" :x2="42" :y2="257" :w="1.7" :head="11" />
      <SvgTex :x="128" :y="27" t="*z*" anchor="middle" />
      <SvgTex :x="381" :y="204" t="*y*" anchor="middle" />
      <SvgTex :x="27" :y="259" t="*x*" anchor="middle" />
      <path d="M293 54V222L238 181M293 222L90 222" class="aux" />
      <VecArrow :x1="145" :y1="181" :x2="293" :y2="54" :w="2.6" :head="11" />
      <circle cx="293" cy="54" r="6" class="dot" />
      <VecArrow :x1="293" :y1="54" :x2="293" :y2="151" color="var(--c-force)" :w="3" :head="11" />
      <SvgTex :x="126" :y="177" t="O" anchor="middle" />
      <SvgTex :x="199" :y="113" t="**r**" anchor="middle" />
      <SvgTex :x="307" :y="105" t="*m***g**" color="var(--c-force)" />
    </template>
    <template v-else>
      <circle cx="186" cy="150" r="105" fill="none" stroke="var(--c-aux)" stroke-width="1.8" />
      <circle cx="186" cy="150" r="4" class="dot" />
      <SvgTex :x="201" :y="174" t="O" anchor="middle" />
      <template v-if="mode === 'tangent'">
        <VecArrow :x1="186" :y1="150" :x2="291" :y2="150" :w="2.6" :head="11" />
        <SvgTex :x="237" :y="173" t="*R*" anchor="middle" />
        <VecArrow :x1="291" :y1="150" :x2="291" :y2="45" color="var(--c-force)" :w="3" :head="11" />
        <SvgTex :x="306" :y="65" t="**F**" color="var(--c-force)" />
        <RotationArrow :x="186" :y="150" :r="60" :from="12" :to="118" />
        <circle cx="291" cy="150" r="6" class="dot" />
      </template>
      <template v-else>
        <g v-for="a in [0, -120, 120]" :key="a" :transform="'rotate('+a+' 186 150)'">
          <path d="M195 150H291" class="aux" />
          <VecArrow :x1="291" :y1="150" :x2="221" :y2="150" color="var(--c-force)" :w="3" :head="11" />
          <VecArrow :x1="291" :y1="150" :x2="291" :y2="76" color="var(--c-vel)" :w="3" :head="11" />
          <circle cx="291" cy="150" r="6" class="dot" />
        </g>
        <SvgTex :x="303" :y="81" t="**p**" color="var(--c-vel)" />
        <SvgTex :x="248" :y="139" t="**F**" anchor="middle" color="var(--c-force)" />
      </template>
    </template>
  </svg>
</template>
