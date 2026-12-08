import { onBeforeUnmount, onMounted } from 'vue'

export function useReveal(selector: string, threshold = 0.3) {
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold },
    )
    document.querySelectorAll(selector).forEach((el) => observer!.observe(el))
  })

  onBeforeUnmount(() => observer?.disconnect())
}
