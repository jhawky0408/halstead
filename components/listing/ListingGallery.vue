<script setup lang="ts">
import type { Listing } from '~/composables/useListings'

const props = defineProps<{ listing: Listing }>()
</script>

<template>
  <section class="relative overflow-hidden bg-realty-surface py-20 md:py-28 lg:py-32">

    <div class="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

      <!-- Eyebrow -->
      <div class="flex items-center gap-3 mb-6" data-aos="fade-up">
        <div class="accent-line"></div>
        <span class="eyebrow">Gallery</span>
      </div>

      <!-- Heading -->
      <h2
        class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2.4rem] sm:text-[3.2rem] md:text-[4.2rem] lg:text-[5rem] mb-12 md:mb-16"
        data-aos="fade-up"
      >
        Property <span class="gradient-text">Gallery</span>
      </h2>

      <!-- Image grid -->
      <div class="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        <div
          v-for="(img, i) in listing.gallery"
          :key="i"
          class="gallery-item relative rounded-2xl overflow-hidden group cursor-pointer"
          :class="i === 0 ? 'col-span-2 row-span-2' : ''"
          data-aos="fade-up"
          :data-aos-delay="i * 80"
        >
          <NuxtImg
            :src="img"
            :alt="`${listing.name} - Photo ${i + 1}`"
            class="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
            :class="i === 0 ? 'aspect-[4/3]' : 'aspect-square'"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-realty-dark/0 group-hover:bg-realty-dark/20 transition-colors duration-500" />

          <!-- Hover icon -->
          <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div class="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gallery-item {
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.gallery-item:hover {
  transform: translateY(-2px);
}
</style>
