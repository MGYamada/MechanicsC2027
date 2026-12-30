<!-- 第6回：外積の大きさと右手系での向き -->
<script setup lang="ts">
defineProps<{ mode: 'area' | 'hand' | 'order' | 'cycle' }>()
</script>

<template>
  <svg viewBox="0 0 420 276" class="fig" role="img" aria-label="外積の大きさと右手系での向き">
    <template v-if="mode === 'area'">
      <path d="M48 224L156 80H372L264 224Z" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
      <VecArrow :x1="48" :y1="224" :x2="264" :y2="224" :w="2.6" :head="11" />
      <VecArrow :x1="48" :y1="224" :x2="156" :y2="80" color="var(--c-vel)" :w="2.6" :head="11" />
      <path d="M156 80V224" class="aux" />
      <path d="M156 211H169V224" fill="none" stroke="var(--c-aux)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" />
      <path d="M94 224A46 46 0 0 0 75.6 187.2" fill="none" stroke="var(--c-ink)" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" />
      <SvgTex :x="103" :y="202" t="*θ*" anchor="middle" />
      <SvgTex :x="157" :y="253" t="**A**" anchor="middle" />
      <SvgTex :x="81" :y="144" t="**B**" anchor="middle" color="var(--c-vel)" />
      <SvgTex :x="166" :y="160" t="*B* sin *θ*" />
    </template>
    <template v-else-if="mode === 'cycle'">
      <g v-for="(a, i) in [90, -30, -150]" :key="a">
        <RotationArrow :x="210" :y="143" :r="99" :from="a+22" :to="a+98" />
        <SvgTex :x="210+99*Math.cos(a*Math.PI/180)" :y="150-99*Math.sin(a*Math.PI/180)" :t="['**e**_{x}', '**e**_{z}', '**e**_{y}'][i]" :size="24" anchor="middle" />
      </g>
      <SvgTex :x="210" :y="147" t="正の順序" anchor="middle" color="var(--slidev-theme-primary)" :size="17" />
    </template>
    <template v-else-if="mode === 'hand'">
      <VecArrow :x1="78" :y1="235" :x2="351" :y2="235" :w="3" :head="11" />
      <VecArrow :x1="78" :y1="235" :x2="78" :y2="21" color="var(--c-vel)" :w="3" :head="11" />
      <SvgTex :x="368" :y="241" t="**A**" anchor="middle" :size="22" />
      <SvgTex :x="50" :y="39" t="**B**" anchor="middle" color="var(--c-vel)" :size="22" />
      <RotationArrow :x="78" :y="235" :r="98" :from="6" :to="84" color="var(--c-hl)" />
      <SvgTex :x="182" :y="181" t="指を曲げる向き" color="var(--c-hl)" :size="17" />
      <circle cx="223" cy="80" r="24" fill="white" stroke="var(--slidev-theme-primary)" stroke-width="2.6" />
      <circle cx="223" cy="80" r="6" fill="var(--slidev-theme-primary)" />
      <SvgTex :x="263" :y="74" t="**A** × **B**" color="var(--slidev-theme-primary)" :size="20" />
      <SvgTex :x="263" :y="103" t="手前向き" color="var(--slidev-theme-primary)" :size="17" />
    </template>
    <template v-else>
      <g v-for="i in [0, 1]" :key="i" :transform="'translate('+i*210+' 0)'">
        <VecArrow :x1="40" :y1="175" :x2="174" :y2="175" :w="2.6" :head="11" />
        <VecArrow :x1="40" :y1="175" :x2="40" :y2="41" color="var(--c-vel)" :w="2.6" :head="11" />
        <SvgTex :x="179" :y="197" t="**A**" anchor="middle" />
        <SvgTex :x="22" :y="47" t="**B**" anchor="middle" color="var(--c-vel)" />
        <RotationArrow :x="40" :y="175" :r="65" :from="i ? 83 : 7" :to="i ? 7 : 83" color="var(--c-hl)" />
        <circle cx="136" cy="73" r="16" fill="white" stroke="var(--slidev-theme-primary)" stroke-width="2.5" />
        <circle v-if="!i" cx="136" cy="73" r="4" fill="var(--slidev-theme-primary)" />
        <path v-else d="M125 62l22 22M147 62l-22 22" stroke="var(--slidev-theme-primary)" stroke-width="2.5" />
        <SvgTex :x="104" :y="223" :t="i ? '**B** × **A**' : '**A** × **B**'" anchor="middle" color="var(--slidev-theme-primary)" />
        <text x="104" y="252" text-anchor="middle">{{ i ? '紙面の奥へ' : '紙面の手前へ' }}</text>
      </g>
    </template>
  </svg>
</template>
