import { onBeforeUnmount, onMounted } from 'vue'

/** Adds the class "in" to every element matching the selector once it scrolls into view. */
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
