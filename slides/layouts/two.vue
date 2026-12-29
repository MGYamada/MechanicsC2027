<!--
  見出し＋左右2段のレイアウト。

  ---
  layout: two
  cols: 1.2fr 1fr   # 左右の幅の比（省略時は 1fr 1fr）
  ---

  # 見出し

  ::left::
  左の内容

  ::right::
  右の内容（図など）

  1行に入る全角文字数の目安（箇条書きの場合）：
    cols: 1fr 1.05fr → 約18字　　cols: 1.2fr 1fr → 約20字
    cols: 1.3fr 1fr  → 約21字　　cols: 1.45fr 1fr → 約22字
  これを超えると行末で折り返すので、文を短くするか <br> で区切る。
-->
<script setup lang="ts">
const props = defineProps<{ cols?: string; rightClass?: string }>()
</script>

<template>
  <div class="slidev-layout two">
    <div class="two-head">
      <slot />
    </div>
    <div class="two-body" :style="{ gridTemplateColumns: props.cols || '1fr 1fr' }">
      <div class="two-left">
        <slot name="left" />
      </div>
      <div class="two-right" :class="props.rightClass">
        <slot name="right" />
      </div>
    </div>
  </div>
</template>
