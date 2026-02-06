<script setup lang="ts">
import type { Listing } from '~/composables/useListings'

defineProps<{
  listing: Listing
}>()

const playing = ref(false)
</script>

<template>
  <section class="relative bg-realty-surface overflow-hidden">
    <div class="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-20 md:py-28">
      <div class="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <!-- Left: Copy -->
        <div>
          <div class="flex items-center gap-3 mb-5" data-aos="fade-up">
            <div class="w-2 h-2 rounded-full bg-realty-gold" />
            <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
              Video Tour
            </p>
          </div>

          <h2
            class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2rem] sm:text-[2.6rem] md:text-[3rem] mb-5"
            data-aos="fade-up"
            data-aos-delay="50"
          >
            Walk Through <span class="gradient-text">Every Room</span>
          </h2>

          <p
            class="text-realty-dark/40 text-[15px] md:text-base leading-[1.85] max-w-md mb-8"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Experience this property from the comfort of your home with our professionally produced video walkthrough. See the flow of the floor plan, natural light, and premium finishes up close.
          </p>

          <div class="flex flex-wrap gap-5" data-aos="fade-up" data-aos-delay="150">
            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 bg-realty-gold/10 rounded-lg flex items-center justify-center">
                <svg class="w-4 h-4 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </div>
              <span class="text-realty-dark/40 text-sm">4K Quality</span>
            </div>
            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 bg-realty-gold/10 rounded-lg flex items-center justify-center">
                <svg class="w-4 h-4 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span class="text-realty-dark/40 text-sm">3 min tour</span>
            </div>
          </div>
        </div>

        <!-- Right: Video placeholder -->
        <div data-aos="fade-left" data-aos-delay="100">
          <div class="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer" @click="playing = !playing">
            <!-- Thumbnail -->
            <NuxtImg
              :src="listing.gallery[0]"
              :alt="`${listing.name} video tour`"
              class="w-full h-full object-cover"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-realty-dark/30 group-hover:bg-realty-dark/40 transition-colors duration-300" />

            <!-- Play button -->
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="relative">
                <!-- Pulse ring -->
                <div class="absolute inset-0 w-20 h-20 bg-realty-gold/20 rounded-full animate-ping" style="animation-duration: 2s" />
                <div class="relative w-20 h-20 bg-realty-gold/90 hover:bg-realty-gold rounded-full flex items-center justify-center transition-colors shadow-lg">
                  <svg class="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>

            <!-- Duration badge -->
            <div class="absolute bottom-4 right-4 bg-realty-dark/70 backdrop-blur-sm text-white text-[10px] tracking-wider px-3 py-1.5 rounded-full">
              3:24
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
