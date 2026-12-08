<script setup lang="ts">
defineProps<{ open: boolean }>()
const emit = defineEmits<{ navigate: [] }>()

const links = [
  { href: '#about', label: 'About' },
  { href: '#classes', label: 'Classes' },
  { href: '#timetable', label: 'Timetable' },
  { href: '#join', label: 'Join' },
]
</script>

<template>
  <nav class="overlay" :class="{ open }" :aria-hidden="!open">
    <a v-for="link in links" :key="link.href" :href="link.href" @click="emit('navigate')">{{ link.label }}</a>
  </nav>
</template>
