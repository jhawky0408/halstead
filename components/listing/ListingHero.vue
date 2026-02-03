<script setup lang="ts">
import type { Listing } from '~/composables/useListings'

const props = defineProps<{ listing: Listing }>()

const loaded = ref(false)

onMounted(async () => {
  await document.fonts.ready
  setTimeout(() => { loaded.value = true }, 50)
})
</script>

<template>
  <section class="relative w-full min-h-[70vh] max-h-[1100px] bg-realty-cream overflow-hidden pt-48">

    <!-- Background image (z-2) -->
    <div
      class="absolute inset-0 z-[2] transition-all duration-[1500ms] ease-out"
      :class="loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'"
    >
      <NuxtImg
        :src="listing.image"
        :alt="listing.name"
        class="w-full h-full object-cover"
        loading="eager"
      />
    </div>

    <!-- Vignette (z-3) -->
    <div class="listing-hero-vignette absolute inset-0 z-[3]" />

    <!-- UI overlays (z-4) -->
    <div class="absolute inset-0 z-[4] px-6 md:px-10 lg:px-14 pointer-events-none">

      <!-- Back link -->
      <NuxtLink
        to="/listings"
        class="absolute top-28 md:top-32 left-6 md:left-10 lg:left-14
               pointer-events-auto inline-flex items-center gap-2.5 text-white/50 text-[10px]
               font-semibold tracking-[.2em] uppercase hover:text-white transition-colors duration-300
               transition-all duration-700 delay-100"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        All Listings
      </NuxtLink>

      <!-- Status + tag badges (top right) -->
      <div
        class="absolute top-28 md:top-32 right-6 md:right-10 lg:right-14
               flex items-center gap-2 transition-all duration-700 delay-200"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
      >
        <div class="bg-white rounded-full px-4 py-1.5 shadow-lg flex items-center h-7">
          <span class="font-display font-semibold text-realty-dark text-[10px] tracking-[0.12em] uppercase leading-none">
            {{ listing.status }}
          </span>
        </div>
        <div
          v-if="listing.tag"
          class="bg-realty-gold/90 backdrop-blur-sm rounded-full px-4 py-1.5 flex items-center h-7"
        >
          <span class="font-display font-semibold text-white text-[10px] tracking-[0.12em] uppercase leading-none">
            {{ listing.tag }}
          </span>
        </div>
      </div>

      <!-- Bottom content -->
      <div class="absolute bottom-[8%] md:bottom-[10%] left-6 md:left-10 lg:left-14 right-6 md:right-10 lg:right-14">
        <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6">

          <!-- Address -->
          <div
            class="transition-all duration-1000 delay-300"
            :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'"
          >
            <p class="text-white/35 text-[9px] font-display tracking-[0.25em] uppercase mb-2">
              {{ listing.neighborhood }}, {{ listing.city }}
            </p>
            <h1 class="neg font-display font-extrabold text-white text-[2rem] sm:text-[2.8rem] md:text-[3.5rem] lg:text-[4.2rem] leading-[1.05]">
              {{ listing.name }}
            </h1>
          </div>

          <!-- Price -->
          <div
            class="transition-all duration-1000 delay-500"
            :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'"
          >
            <p class="text-white/40 text-[9px] font-display tracking-[0.2em] uppercase mb-1 md:text-right">Asking Price</p>
            <span class="neg font-display font-bold text-white text-3xl sm:text-4xl md:text-5xl leading-none tracking-tight">
              ${{ listing.price }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.listing-hero-vignette {
  background:
    linear-gradient(180deg,
      rgba(253, 251, 247, 0.4)   0%,
      rgba(253, 251, 247, 0.0)   30%,
      rgba(253, 251, 247, 0.0)   40%,
      rgba(253, 251, 247, 0.3)   55%,
      rgba(253, 251, 247, 0.7)   68%,
      rgba(253, 251, 247, 0.95)  80%,
      rgba(253, 251, 247, 1)     100%);
}
</style>
