<script setup lang="ts">
import { plans } from '../data/club'
</script>

<template>
  <section id="join" class="pricing">
    <h3>JOIN THE CLUB</h3>
    <div class="plans">
      <div v-for="p in plans" :key="p.name" class="plan">
        <h4>{{ p.name }}</h4>
        <strong>{{ p.price }}</strong>
        <p>{{ p.note }}</p>
      </div>
    </div>
    <p class="note">Klinkvuist is a fictional club. These plans are part of the concept and cannot be bought.</p>
  </section>
</template>
