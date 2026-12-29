<!--
  SVG 内に数式風のラベルを書く。
    **r**   ベクトル（文字の上に矢印。本文の \vec{r} と同じ形）
    *t*     斜体（変数）
    _{0}    下付き　　^{2}  上付き
    _{\rm N} 立体の添字（物体の名前など）。添字の英字は、指定がなければ斜体になる
  例： <SvgTex :x="100" :y="50" t="**r**(*t*+Δ*t*)" />

  矢印は、ブラウザが文字を配置したあとに、その文字の位置を測って描く。
-->
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { glyphMetric, VEC_H, VEC_PATH, VEC_W, X_HEIGHT } from '../utils/mathMetrics'

const p = withDefaults(defineProps<{
  x: number
  y: number
  t: string
  size?: number
  anchor?: 'start' | 'middle' | 'end'
  color?: string
}>(), { size: 18, anchor: 'start', color: 'var(--c-ink)' })

const segs = computed(() => {
  const out: { t: string, cls: string, lvl: number, vec: boolean }[] = []
  const s = p.t
  let i = 0
  let vec = false
  let ital = false
  let lvl = 0
  let buf = ''
  const flush = () => {
    if (buf) {
      // \rm で始まる添字は立体にする
      const roman = buf.startsWith('\\rm ')
      if (roman)
        buf = buf.slice(4)
      // ベクトルの文字と添字の英字は、指定がなくても斜体にする
      const letters = !roman && /^[A-Za-zα-ω]+$/.test(buf) && (vec || lvl !== 0)
      out.push({ t: buf, cls: (ital || letters) ? 'mi' : 'mr', lvl, vec })
      buf = ''
    }
  }
  while (i < s.length) {
    if (s.startsWith('**', i)) {
      flush()
      vec = !vec
      i += 2
    }
    else if (s[i] === '*') {
      flush()
      ital = !ital
      i += 1
    }
    else if ((s[i] === '_' || s[i] === '^') && s[i + 1] === '{') {
      flush()
      lvl = s[i] === '_' ? 1 : -1
      i += 2
    }
    else if (s[i] === '}' && lvl !== 0) {
      flush()
      lvl = 0
      i += 1
    }
    else {
      buf += s[i]
      i += 1
    }
  }
  flush()
  const shift = (l: number) => (l === 1 ? 0.26 : l === -1 ? -0.42 : 0) * p.size
  return out.map((seg, k) => ({
    ...seg,
    dy: shift(seg.lvl) - (k ? shift(out[k - 1].lvl) : 0),
    fs: seg.lvl ? p.size * 0.72 : p.size,
  }))
})

// 矢印をのせる文字：ラベル全体での文字位置と、その文字の大きさ
const vecs = computed(() => {
  const out: { i: number, ch: string, em: number }[] = []
  let i = 0
  for (const s of segs.value) {
    if (s.vec)
      [...s.t].forEach((ch, k) => out.push({ i: i + k, ch, em: s.fs }))
    i += s.t.length
  }
  return out
})

const el = ref<SVGTextElement>()
const arrows = ref<{ x: number, y: number, k: number }[]>([])

function measure() {
  const t = el.value
  if (!t)
    return
  if (!vecs.value.length) {
    arrows.value = []
    return
  }
  // スライドが非表示のあいだは文字の位置を測れない。表示されたときに測り直す
  if (t.getNumberOfChars() <= vecs.value[vecs.value.length - 1].i)
    return
  arrows.value = vecs.value.map((v) => {
    const a = t.getStartPositionOfChar(v.i)
    const b = t.getEndPositionOfChar(v.i)
    const [h, skew] = glyphMetric(v.ch)
    return {
      x: (a.x + b.x) / 2 + (skew - VEC_W / 2) * v.em,
      y: a.y - (Math.max(0, h - X_HEIGHT) + VEC_H) * v.em,
      k: v.em / 1000,
    }
  })
}

// 表示・非表示の切り替えやフォントの読み込みで文字の位置が変わるたびに測り直す
let ro: ResizeObserver | undefined
onMounted(() => {
  measure()
  if (el.value && typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(measure)
    ro.observe(el.value)
  }
  document.fonts?.ready.then(measure)
})
onBeforeUnmount(() => ro?.disconnect())
watch(() => [p.t, p.x, p.y, p.size, p.anchor], () => nextTick(measure))
</script>

<template>
  <g>
    <text ref="el" :x="x" :y="y" :text-anchor="anchor" :style="{ fill: color, fontSize: `${size}px`, whiteSpace: 'pre' }">
      <tspan v-for="(s, k) in segs" :key="k" :class="s.cls" :dy="s.dy" :style="{ fontSize: `${s.fs}px` }">{{ s.t }}</tspan>
    </text>
    <path
      v-for="(a, k) in arrows" :key="`v${k}`" :d="VEC_PATH"
      :transform="`translate(${a.x} ${a.y}) scale(${a.k})`"
      :style="{ fill: color, stroke: 'none' }"
    />
  </g>
</template>
