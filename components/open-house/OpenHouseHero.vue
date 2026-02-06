<script setup lang="ts">
import type { Listing } from '~/composables/useListings'

const props = defineProps<{
  listing: Listing
}>()

const scrollToForm = () => {
  document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section class="relative h-[85vh] min-h-[600px] max-h-[900px] overflow-hidden">
    <!-- Hero image -->
    <NuxtImg
      :src="listing.image"
      :alt="listing.name"
      class="absolute inset-0 w-full h-full object-cover"
      loading="eager"
    />

    <!-- Gradient overlays -->
    <div class="absolute inset-0 bg-gradient-to-t from-realty-dark via-realty-dark/40 to-transparent" />
    <div class="absolute inset-0 bg-gradient-to-r from-realty-dark/30 to-transparent" />

    <!-- Status badge -->
    <div class="absolute top-6 left-6 md:top-10 md:left-10 z-10" data-aos="fade-down">
      <div class="flex items-center gap-3">
        <span
          v-if="listing.status"
          class="bg-realty-gold text-white text-[9px] font-semibold tracking-[.25em] uppercase px-4 py-2 inline-block"
        >
          {{ listing.status }}
        </span>
        <span
          v-if="listing.tag"
          class="bg-white/10 backdrop-blur-sm text-white/80 text-[9px] font-semibold tracking-[.2em] uppercase px-4 py-2 inline-block border border-white/10"
        >
          {{ listing.tag }}
        </span>
      </div>
    </div>

    <!-- Open House badge -->
    <div class="absolute top-6 right-6 md:top-10 md:right-10 z-10" data-aos="fade-down" data-aos-delay="100">
      <div class="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl px-5 py-3 text-center">
        <p class="text-realty-gold text-[9px] tracking-[.2em] uppercase font-semibold mb-0.5">Open House</p>
        <p class="text-white font-display font-bold text-lg leading-none">This Weekend</p>
        <p class="text-white/50 text-[10px] mt-0.5">Sat & Sun 1-4 PM</p>
      </div>
    </div>

    <!-- Bottom content -->
    <div class="absolute bottom-0 left-0 right-0 z-10">
      <div class="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 pb-12 md:pb-16">
        <div class="max-w-2xl">
          <!-- Location -->
          <p
            class="text-white/40 text-[10px] tracking-[.3em] uppercase mb-3"
            data-aos="fade-up"
          >
            {{ listing.neighborhood }} · {{ listing.city }}, TX
          </p>

          <!-- Property name -->
          <h1
            class="neg font-display font-extrabold text-white leading-[1.05] text-[2.2rem] sm:text-[3rem] md:text-[4rem] lg:text-[5rem] mb-4"
            data-aos="fade-up"
            data-aos-delay="50"
          >
            {{ listing.name }}
          </h1>

          <!-- Price -->
          <div class="flex items-baseline gap-3 mb-6" data-aos="fade-up" data-aos-delay="100">
            <span class="font-display font-bold text-white text-2xl sm:text-3xl md:text-4xl">${{ listing.price }}</span>
            <span class="text-white/30 text-[10px] tracking-[.15em] uppercase">Asking Price</span>
          </div>

          <!-- Address -->
          <p class="text-white/50 text-sm mb-8" data-aos="fade-up" data-aos-delay="150">
            {{ listing.address }}
          </p>

          <!-- CTA buttons -->
          <div class="flex flex-wrap items-center gap-4" data-aos="fade-up" data-aos-delay="200">
            <button
              @click="scrollToForm"
              class="group inline-flex items-center justify-center gap-3 btn-glow text-white text-[11px]
                     font-display font-semibold tracking-[0.15em] uppercase px-6 sm:px-8 py-4 rounded-full w-full sm:w-auto"
            >
              Tour This Home
              <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <a
              href="tel:+17135550100"
              class="group inline-flex items-center gap-2 text-white/30 text-[11px] font-display
                     tracking-[0.12em] uppercase hover:text-white/60 transition-colors duration-300"
            >
              <svg class="w-4 h-4 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              (713) 555-0100
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 hidden md:block" data-aos="fade-up" data-aos-delay="400">
      <div class="w-5 h-8 border-2 border-white/20 rounded-full flex justify-center pt-1.5">
        <div class="w-1 h-2 bg-white/40 rounded-full animate-bounce" />
      </div>
    </div>
  </section>
</template>
