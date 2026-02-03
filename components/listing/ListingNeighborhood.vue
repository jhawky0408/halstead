<script setup lang="ts">
import type { Listing } from '~/composables/useListings'

const props = defineProps<{ listing: Listing }>()

const highlights = computed(() => [
  {
    icon: 'M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z',
    label: 'Walk Score',
    value: props.listing.walkScore,
    desc: 'Very Walkable',
  },
  {
    icon: 'M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12',
    label: 'Transit Score',
    value: props.listing.transitScore,
    desc: 'Excellent Transit',
  },
  {
    icon: 'M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0L3 16.5m15-3.379a48.474 48.474 0 00-6-.371c-2.032 0-4.034.126-6 .371m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.169c0 .621-.504 1.125-1.125 1.125H4.125A1.125 1.125 0 013 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 016 13.12M12.265 3.11a.375.375 0 11-.53 0L12 2.845l.265.265zm-3 0a.375.375 0 11-.53 0L9 2.845l.265.265zm6 0a.375.375 0 11-.53 0L15 2.845l.265.265z',
    label: 'Dining Score',
    value: props.listing.diningScore,
    desc: 'World-Class Dining',
  },
])
</script>

<template>
  <section class="relative bg-realty-cream overflow-hidden py-20 md:py-28 lg:py-32">

    <div class="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

      <!-- Eyebrow -->
      <div class="flex items-center gap-3 mb-6" data-aos="fade-up">
        <div class="w-2 h-2 rounded-full bg-realty-gold" />
        <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
          {{ listing.neighborhood }}
        </p>
      </div>

      <!-- Heading -->
      <h2
        class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2.4rem] sm:text-[3.2rem] md:text-[4.2rem] lg:text-[5rem] mb-4"
        data-aos="fade-up"
      >
        Explore <span class="gradient-text">{{ listing.neighborhood }}</span>
      </h2>

      <!-- Gold line -->
      <div class="h-[2px] w-20 md:w-28 bg-realty-gold mt-4 mb-12 md:mb-16 rounded-full" data-aos="fade-right" data-aos-delay="100" />

      <!-- Grid: description + highlight cards -->
      <div class="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-12 md:mb-16">

        <!-- Description -->
        <div class="lg:col-span-7" data-aos="fade-up">
          <p class="text-realty-dark/55 text-[15px] md:text-[16px] leading-[1.85] max-w-[580px]">
            {{ listing.neighborhoodDesc }}
          </p>
        </div>

        <!-- Highlight cards -->
        <div class="lg:col-span-5 grid grid-cols-3 gap-4" data-aos="fade-left" data-aos-delay="150">
          <div
            v-for="item in highlights"
            :key="item.label"
            class="bg-white rounded-2xl p-5 shadow-sm border border-realty-dark/[0.04] text-center neighborhood-card"
          >
            <div class="w-10 h-10 rounded-xl bg-realty-cream flex items-center justify-center mx-auto mb-3">
              <svg class="w-5 h-5 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" :d="item.icon" />
              </svg>
            </div>
            <span class="neg font-display font-bold text-realty-dark text-2xl leading-none block mb-1">
              {{ item.value }}
            </span>
            <p class="text-realty-dark/25 text-[8px] font-display tracking-[0.15em] uppercase mb-1">
              {{ item.label }}
            </p>
            <p class="text-realty-gold text-[9px] font-display font-medium">
              {{ item.desc }}
            </p>
          </div>
        </div>
      </div>

      <!-- Neighborhood image -->
      <div
        class="relative rounded-2xl lg:rounded-3xl overflow-hidden"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <NuxtImg
          src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1400&q=80"
          :alt="listing.neighborhood"
          class="w-full h-[300px] sm:h-[400px] md:h-[480px] object-cover"
          loading="lazy"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-realty-dark/50 via-transparent to-transparent" />

        <!-- Overlay label -->
        <div class="absolute bottom-6 left-6 md:bottom-8 md:left-8">
          <p class="text-white/40 text-[9px] font-display tracking-[0.2em] uppercase mb-1">Neighborhood</p>
          <h3 class="neg font-display font-bold text-white text-2xl md:text-3xl">
            {{ listing.neighborhood }}
          </h3>
          <p class="text-white/40 text-sm mt-1">{{ listing.city }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.neighborhood-card {
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.neighborhood-card:hover {
  transform: translateY(-3px);
}
</style>
