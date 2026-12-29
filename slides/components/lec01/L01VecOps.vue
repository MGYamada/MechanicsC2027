<!-- 第1回：ベクトルの和・差・実数倍 -->
<template>
  <svg viewBox="0 0 860 250" class="fig">
    <!-- 和 -->
    <SvgTex :x="135" :y="24" t="和　**A** + **B**" anchor="middle" :size="18" />
    <path class="aux" d="M40 205 L75 95 L215 70" />
    <VecArrow :x1="40" :y1="205" :x2="180" :y2="180" />
    <VecArrow :x1="180" :y1="180" :x2="215" :y2="70" />
    <VecArrow :x1="40" :y1="205" :x2="215" :y2="70" color="var(--c-acc)" :w="2.8" />
    <SvgTex :x="112" :y="215" t="**A**" />
    <SvgTex :x="208" :y="135" t="**B**" />
    <SvgTex :x="78" :y="124" t="**A** + **B**" color="var(--c-acc)" />

    <!-- 差 -->
    <SvgTex :x="425" :y="24" t="差　**A** − **B**" anchor="middle" :size="18" />
    <VecArrow :x1="340" :y1="205" :x2="500" :y2="170" />
    <VecArrow :x1="340" :y1="205" :x2="410" :y2="85" />
    <VecArrow :x1="410" :y1="85" :x2="500" :y2="170" color="var(--c-acc)" :w="2.8" />
    <SvgTex :x="425" :y="212" t="**A**" />
    <SvgTex :x="350" :y="140" t="**B**" />
    <SvgTex :x="466" :y="118" t="**A** − **B**" color="var(--c-acc)" />

    <!-- 実数倍 -->
    <SvgTex :x="710" :y="24" t="実数倍　*c* **A**" anchor="middle" :size="18" />
    <VecArrow :x1="630" :y1="100" :x2="710" :y2="70" />
    <VecArrow :x1="630" :y1="170" :x2="790" :y2="110" color="var(--c-acc)" :w="2.8" />
    <VecArrow :x1="730" :y1="200" :x2="650" :y2="230" color="var(--c-acc)" :w="2.8" />
    <SvgTex :x="655" :y="72" t="**A**" />
    <SvgTex :x="688" :y="128" t="2**A**" color="var(--c-acc)" />
    <SvgTex :x="700" :y="238" t="−**A**" color="var(--c-acc)" />
  </svg>
</template>
