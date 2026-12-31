<template>
  <svg viewBox="0 0 405 298" class="fig" role="img" aria-label="地面を上から見た北半球の振動面。東西から次第に時計回りに向きを変える">
    <VecArrow :x1="190" :y1="275" :x2="190" :y2="13" color="var(--c-aux)" :w="1.5" />
    <VecArrow :x1="32" :y1="145" :x2="384" :y2="145" color="var(--c-aux)" :w="1.5" />
    <text x="205" y="24">北</text><text x="371" y="129">東</text>
    <path v-for="a in [0,15,30,45]" :key="a" d="M55 145H325" stroke="var(--c-vel)" stroke-width="3"
      :opacity="0.3+a/65" :transform="'rotate('+a+' 190 145)'" />
    <circle cx="190" cy="145" r="4" class="dot" />
    <path d="M275 145A85 85 0 0 1 254 201" fill="none" stroke="var(--c-hl)" stroke-width="3" />
    <VecArrow :x1="259" :y1="194" :x2="250" :y2="205" color="var(--c-hl)" :w="3" :head="12" />
    <text x="290" y="77">北半球</text>
    <text x="297" y="231">時計回り</text>
  </svg>
</template>
