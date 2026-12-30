<!-- 第11回：1回転で円周と同じ距離を進む車輪 -->
<template>
  <svg viewBox="0 0 420 245" class="fig" role="img" aria-label="1回転で円周と同じ距離を進む車輪">
    <Ground :x1="11" :x2="409" :y="167" />
    <circle cx="66" cy="121" r="46" class="aux" />
    <circle cx="355" cy="121" r="46" fill="var(--c-box-bg)" stroke="var(--c-ink)" stroke-width="2" />
    <path d="M66 121H355" class="aux" />
    <VecArrow :x1="129" :y1="121" :x2="290" :y2="121" color="var(--c-vel)" :w="2.5" :head="11" />
    <path d="M66 121V167M355 121V167" class="curve" />
    <circle cx="66" cy="121" r="5" fill="var(--c-hl)" />
    <circle cx="355" cy="121" r="5" fill="var(--c-hl)" />
    <path d="M66 167H355" fill="none" stroke="var(--c-hl)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" />
    <circle cx="66" cy="167" r="5" fill="var(--slidev-theme-primary)" />
    <circle cx="355" cy="167" r="5" fill="var(--slidev-theme-primary)" />
    <SvgTex :x="335" :y="150" t="*R*" anchor="middle" />
    <RotationArrow :x="210" :y="59" :r="39" :from="71" :to="-232" />
    <SvgTex :x="210" :y="65" t="1周" anchor="middle" color="var(--c-sub)" :size="16" />
    <path d="M66 188V210M355 188V210M66 200H355" fill="none" stroke="var(--c-aux)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" />
    <SvgTex :x="210" :y="227" t="2*πR*" anchor="middle" />
  </svg>
</template>
