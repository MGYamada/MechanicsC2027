<!-- 各スライド下部のフッター：回・節の名前とページ番号 -->
<script setup lang="ts">
import { useNav, useSlideContext } from '@slidev/client'
import { computed } from 'vue'

const { $page } = useSlideContext()
const { slides, total } = useNav()

const head = computed(() => slides.value[0]?.meta?.slide?.frontmatter ?? {})

// 直近のスライドで指定された section を節の名前として使う
const section = computed(() => {
  for (let i = $page.value - 1; i >= 0; i--) {
    const s = slides.value[i]?.meta?.slide?.frontmatter?.section
    if (s)
      return s
  }
  return ''
})
</script>

<template>
  <footer v-if="$page > 1" class="lec-footer">
    <span>{{ head.course }}　{{ head.lecture }}<template v-if="section">　｜　{{ section }}</template></span>
    <span>{{ $page }} / {{ total }}</span>
  </footer>
</template>
