import AOS from 'aos'
import 'aos/dist/aos.css'

export default defineNuxtPlugin((nuxtApp) => {
  if (typeof window !== 'undefined') {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    nuxtApp.hook('app:mounted', () => {
      AOS.init({
        duration: prefersReducedMotion ? 0 : 800,
        easing: 'ease-out',
        once: true,
        offset: 50,
        disable: prefersReducedMotion,
      })
    })

    // Refresh AOS on page transitions
    nuxtApp.hook('page:finish', () => {
      AOS.refresh()
    })
  }
})
