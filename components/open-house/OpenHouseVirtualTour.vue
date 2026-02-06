<script setup lang="ts">
import type { Listing } from '~/composables/useListings'

defineProps<{
  listing: Listing
}>()
</script>

<template>
  <section class="relative bg-realty-cream overflow-hidden">
    <div class="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-20 md:py-28">
      <!-- Heading -->
      <div class="text-center mb-10 md:mb-14" data-aos="fade-up">
        <div class="flex items-center justify-center gap-3 mb-4">
          <div class="w-2 h-2 rounded-full bg-realty-gold" />
          <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
            3D Virtual Tour
          </p>
        </div>
        <h2 class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2rem] sm:text-[2.6rem] md:text-[3.4rem] mb-4">
          Step Inside <span class="gradient-text">Virtually</span>
        </h2>
        <p class="text-realty-dark/40 text-[15px] md:text-base max-w-lg mx-auto leading-[1.85]">
          Explore every corner of this property with our immersive 3D tour. Navigate room to room at your own pace.
        </p>
      </div>

      <!-- Virtual tour placeholder -->
      <div
        class="relative rounded-2xl overflow-hidden border border-realty-dark/[0.06] shadow-card"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <div class="aspect-[16/9] bg-realty-surface flex flex-col items-center justify-center relative">
          <!-- Decorative grid -->
          <div class="absolute inset-0 dot-grid opacity-50" />

          <!-- Placeholder content -->
          <div class="relative z-10 text-center px-6">
            <div class="w-16 h-16 mx-auto mb-5 bg-realty-gold/10 rounded-2xl flex items-center justify-center">
              <svg class="w-8 h-8 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
              </svg>
            </div>
            <h3 class="font-display font-bold text-realty-dark text-xl mb-2">3D Tour Coming Soon</h3>
            <p class="text-realty-dark/40 text-sm max-w-sm mx-auto mb-6">
              Our Matterport 3D walkthrough is being prepared. Check back soon or request a private tour in the meantime.
            </p>
            <button
              @click="document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })"
              class="inline-flex items-center gap-2 text-realty-gold text-[11px] font-display font-semibold tracking-[.15em] uppercase hover:text-realty-gold/80 transition-colors"
            >
              Request Private Tour
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
