<script setup lang="ts">
import { ref, watch } from 'vue'
import MenuOverlay from './components/MenuOverlay.vue'
import HeroLines from './components/HeroLines.vue'
import LitStatement from './components/LitStatement.vue'
import ClassList from './components/ClassList.vue'
import Timetable from './components/Timetable.vue'
import Gallery from './components/Gallery.vue'
import Pricing from './components/Pricing.vue'
import SiteFooter from './components/SiteFooter.vue'
import { useScroll } from './composables/useScroll'
import { image } from './data/club'

const menuOpen = ref(false)
watch(menuOpen, (open) => document.body.classList.toggle('no-scroll', open))

const { y } = useScroll()
</script>

<template>
  <div class="mono" :style="{ transform: `translate(-50%, calc(-50% + ${y * -0.15}px))` }" aria-hidden="true">Kv</div>

  <a class="logo-top" href="#top"><img :src="image('kv-logo.jpg')" alt="Klinkvuist Boxing Club logo" /></a>
  <button class="menu-btn" type="button" :class="{ open: menuOpen }" @click="menuOpen = !menuOpen">
    MENU <span class="plus">+</span>
  </button>
  <MenuOverlay :open="menuOpen" @navigate="menuOpen = false" />

  <main id="top">
    <HeroLines />
    <LitStatement />
    <ClassList />
    <Timetable />
    <Gallery />
    <Pricing />
  </main>
  <SiteFooter />
</template>
