<script setup lang="ts">
import { image } from '../data/club'
import { useReveal } from '../composables/useReveal'

const shots = [
  { file: 'np-gym.jpg', title: 'The floor', text: 'Twelve heavy bags, one ring and a lot of chalk.' },
  { file: 'np-ring.jpg', title: 'The ring', text: 'Open for sparring on Tuesday, Thursday and Saturday.' },
  { file: 'np-gloves.jpg', title: 'Loan gloves', text: 'Borrow a pair for your first sessions.' },
  { file: 'np-bag.jpg', title: 'Late rounds', text: 'Open gym runs until ten on Friday.' },
]

useReveal('.gallery figure', 0.2)
</script>

<template>
  <section class="gallery">
    <figure v-for="s in shots" :key="s.file">
      <img :src="image(s.file)" :alt="s.title" loading="lazy" />
      <figcaption><b>{{ s.title }}</b>{{ s.text }}</figcaption>
    </figure>
  </section>
</template>
