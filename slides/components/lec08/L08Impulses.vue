<!-- 第8回：外力の力積を最大値と衝突時間で見積もる -->
<template>
  <svg viewBox="0 0 420 260" class="fig" role="img" aria-label="外力の力積を最大値と衝突時間で見積もる">
    <rect x="86" y="57" width="240" height="151" fill="var(--c-box-bg)" stroke="var(--c-aux)" stroke-width="1.5" />
    <path d="M86 208L86 168Q133 64 181 91T265 130T326 94V208Z" fill="#c8ede0" stroke="var(--c-force)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" />
    <VecArrow :x1="69" :y1="208" :x2="402" :y2="208" :w="1.8" :head="11" />
    <VecArrow :x1="86" :y1="224" :x2="86" :y2="26" :w="1.8" :head="11" />
    <path d="M66 57H348" class="aux" />
    <SvgTex :x="86" :y="18" t="*F*_{\rm ext, x} (N)" anchor="middle" :size="16" />
    <SvgTex :x="388" :y="232" t="*t* (s)" anchor="middle" :size="16" />
    <SvgTex :x="56" :y="63" t="2" anchor="end" />
    <SvgTex :x="70" :y="231" t="0" anchor="middle" />
    <SvgTex :x="326" :y="233" t="0.010" anchor="middle" />
    <SvgTex :x="205" :y="161" t="*J*_{\rm ext, x}" anchor="middle" color="var(--c-force)" />
    <SvgTex :x="213" :y="43" t="上限を与える長方形" anchor="middle" color="var(--slidev-theme-primary)" :size="16" />
  </svg>
</template>
