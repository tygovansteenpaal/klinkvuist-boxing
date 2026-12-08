<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useScroll } from '../composables/useScroll'

const paragraphs = [
  { indent: false, text: 'A boxing club in an old harbour warehouse.' },
  { indent: true, text: 'No mirrors, no music videos, no egos. Just rounds, rope and respect.' },
]

const words = paragraphs.map((p) => ({ ...p, words: p.text.split(' ') }))
const total = words.reduce((n, p) => n + p.words.length, 0)

const el = ref<HTMLElement>()
const { y } = useScroll()
const height = ref(1)
onMounted(() => (height.value = window.innerHeight))

/** How many words are lit, based on how far the section has scrolled through the viewport. */
const lit = computed(() => {
  if (!el.value) return 0
  void y.value
  const r = el.value.getBoundingClientRect()
  const progress = (height.value * 0.85 - r.top) / (r.height * 0.9)
  return Math.round(Math.min(1, Math.max(0, progress)) * total)
})

const offsets = words.map((_, i) => words.slice(0, i).reduce((n, p) => n + p.words.length, 0))
</script>

<template>
  <section id="about" ref="el" class="statement">
    <p v-for="(p, pi) in words" :key="pi" :class="{ indent: p.indent }">
      <span v-for="(w, wi) in p.words" :key="wi" :class="{ lit: offsets[pi] + wi < lit }">{{ w }}</span>
    </p>
  </section>
</template>
