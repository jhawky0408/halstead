// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/image'],
  components: [
    { path: '~/components/shared', pathPrefix: false },
    { path: '~/components/home', pathPrefix: false },
    { path: '~/components/about', pathPrefix: false },
    { path: '~/components/listings', pathPrefix: false },
    { path: '~/components/contact', pathPrefix: false },
    { path: '~/components/listing', pathPrefix: false },
    { path: '~/components/open-house', pathPrefix: false },
  ],
  image: {
    domains: ['images.unsplash.com'],
    format: ['webp', 'avif'],
  },
  devServer: {
    port: 8282
  },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Jordan Halstead | Houston Luxury Real Estate',
      meta: [
        { name: 'description', content: 'Jordan Halstead - Your trusted luxury real estate advisor in Houston, Texas. Exceptional properties, personalized service.' },
        { name: 'theme-color', content: '#FDFBF7' },
        { property: 'og:title', content: 'Jordan Halstead | Houston Luxury Real Estate' },
        { property: 'og:description', content: 'Discover extraordinary properties with Houston\'s premier luxury real estate advisor.' },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap' }
      ]
    }
  }
})
