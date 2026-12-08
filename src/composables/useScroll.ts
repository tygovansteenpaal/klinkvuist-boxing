import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Reactive window scroll position. */
export function useScroll() {
  const y = ref(0)
  const update = () => (y.value = window.scrollY)

  onMounted(() => {
    window.addEventListener('scroll', update, { passive: true })
    update()
  })
  onBeforeUnmount(() => window.removeEventListener('scroll', update))

  return { y }
}
