<script setup lang="ts">
import { reactive } from 'vue'
import { classes, image } from '../data/club'

const preview = reactive({ on: false, x: 0, y: 0, src: '' })

function move(e: MouseEvent, src: string) {
  Object.assign(preview, { on: true, x: e.clientX, y: e.clientY, src })
}
</script>

<template>
  <section id="classes" class="classes">
    <h3>CLASSES</h3>
    <a
      v-for="(c, i) in classes"
      :key="c.id"
      class="row"
      href="#timetable"
      :style="{ '--c': c.color }"
      @mousemove="move($event, image(c.image))"
      @mouseleave="preview.on = false"
    >
      <span class="n">0{{ i + 1 }}</span>
      <span class="t">{{ c.name }}</span>
      <span class="s">{{ c.about }}</span>
      <span class="y">{{ c.level }} · {{ c.minutes }} min</span>
    </a>
    <div
      class="preview"
      :class="{ on: preview.on }"
      :style="{ left: `${preview.x}px`, top: `${preview.y}px`, backgroundImage: `url(${preview.src})` }"
      aria-hidden="true"
    ></div>
  </section>
</template>
