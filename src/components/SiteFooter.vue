<script setup lang="ts">
import { repo } from '../data/club'
</script>

<template>
  <footer>
    <div>
      <p>Klinkvuist Boxing Club is a fictional club. Concept, design and code by Tygo van Steenpaal, built with Vue.</p>
      <p><a :href="repo" target="_blank" rel="noopener">Source on GitHub →</a></p>
      <small>Images generated with Higgsfield</small>
    </div>
    <div class="word">KLINKVUIST<br />BOXING CLUB</div>
  </footer>
</template>
