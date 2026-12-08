<script setup lang="ts">
import { onMounted, ref } from 'vue'

const lines = [
  { words: ['Klinkvuist', 'boxing'], link: { href: '#about', label: 'ABOUT' } },
  { words: ['club.', 'Train'], link: { href: '#classes', label: 'CLASSES' } },
  { words: ['hard,', 'stay'], link: { href: '#timetable', label: 'TIMETABLE' } },
  { words: ['humble.'], link: { href: '#join', label: 'JOIN' } },
]

const shown = ref(false)
onMounted(() => requestAnimationFrame(() => (shown.value = true)))
</script>

<template>
  <section class="hero">
    <div v-for="(line, i) in lines" :key="i" class="line reveal" :class="{ in: shown }">
      <span class="w" :style="{ transitionDelay: `${i * 120}ms` }">{{ line.words[0] }}</span>
      <a class="link" :href="line.link.href">→ {{ line.link.label }}</a>
      <span v-if="line.words[1]" class="w" :style="{ transitionDelay: `${i * 120 + 80}ms` }">{{ line.words[1] }}</span>
    </div>
  </section>
</template>
