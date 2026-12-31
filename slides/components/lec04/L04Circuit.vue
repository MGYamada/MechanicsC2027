<template>
  <svg viewBox="0 0 410 225" class="fig" role="img" aria-label="直列RLC回路。正の電流は抵抗とコイルを通り、コンデンサーの上側の極板に流れ込む">
    <path class="curve" d="M54 92V50H107l5 -11 10 22 10 -22 10 22 10 -22 10 22 5 -11H215
      a13 13 0 0 1 26 0a13 13 0 0 1 26 0a13 13 0 0 1 26 0H348V109
      M321 109H375M321 124H375M348 124V191H54V144" />
    <circle cx="54" cy="118" r="26" class="curve" />
    <path d="M46 107H62M54 99V115M46 130H62" stroke="var(--c-ink)" stroke-width="2" />
    <VecArrow :x1="80" :y1="82" :x2="189" :y2="82" color="var(--c-vel)" />
    <SvgTex :x="131" :y="105" t="*I*" color="var(--c-vel)" />
    <SvgTex :x="91" :y="131" t="*V*(*t*)" />
    <SvgTex :x="129" :y="24" t="*R*" />
    <SvgTex :x="246" :y="24" t="*L*" />
    <SvgTex :x="386" :y="122" t="*C*" />
    <SvgTex :x="285" :y="104" t="+*Q*" />
    <SvgTex :x="285" :y="144" t="−*Q*" />
  </svg>
</template>
