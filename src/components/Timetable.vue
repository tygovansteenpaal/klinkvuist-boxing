<script setup lang="ts">
import { computed, ref } from 'vue'
import { classes, days, timetable, type Day } from '../data/club'

const today = days[Math.min(Math.max(new Date().getDay() - 1, 0), days.length - 1)]
const day = ref<Day>(today)

const sessions = computed(() =>
  timetable
    .filter((s) => s.day === day.value)
    .map((s) => ({ ...s, cls: classes.find((c) => c.id === s.classId)! })),
)
</script>

<template>
  <section id="timetable" class="timetable">
    <h3>TIMETABLE</h3>
    <div class="days" role="tablist">
      <button
        v-for="d in days"
        :key="d"
        type="button"
        role="tab"
        :aria-selected="d === day"
        :class="{ on: d === day }"
        @click="day = d"
      >
        {{ d }}
      </button>
    </div>
    <TransitionGroup name="slot" tag="ul" class="slots">
      <li v-for="s in sessions" :key="s.day + s.time" :style="{ '--c': s.cls.color }">
        <time>{{ s.time }}</time>
        <b>{{ s.cls.name }}</b>
        <span>{{ s.cls.level }} · {{ s.cls.minutes }} min</span>
      </li>
    </TransitionGroup>
  </section>
</template>
