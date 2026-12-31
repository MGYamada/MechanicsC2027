<template>
  <svg class="fig" viewBox="0 0 410 278" role="img" aria-label="時間と速度のグラフ。最初の2秒と次の2秒で面積が等しく符号が逆になる">
    <path d="M55 137V37L205 137Z" fill="var(--c-vel)" opacity=".15" />
    <path d="M205 137L355 237V137Z" fill="var(--c-hl)" opacity=".22" />
    <VecArrow :x1="55" :x2="55" :y1="255" :y2="12" />
    <VecArrow :x1="24" :x2="396" :y1="137" :y2="137" />
    <path d="M55 37L355 237" class="curve" />
    <path d="M55 237H355V137" class="aux" />
    <SvgTex :x="74" :y="20" t="*v*_{x} (m/s)" />
    <text x="28" y="42">2</text><text x="16" y="242">−2</text>
    <text x="34" y="158">0</text><text x="197" y="159">2</text><text x="350" y="126">4</text>
    <text x="369" y="160">t (s)</text>
    <text x="79" y="118">+2 m</text><text x="282" y="171">−2 m</text>
  </svg>
</template>
