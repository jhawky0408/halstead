<script setup lang="ts">
import type { Listing } from '~/composables/useListings'

const props = defineProps<{ listing: Listing }>()

const stats = computed(() => [
  { value: props.listing.beds, label: 'Bedrooms' },
  { value: props.listing.baths, label: 'Bathrooms' },
  { value: props.listing.sqft, label: 'Sq Ft' },
  ...(props.listing.lotSize ? [{ value: props.listing.lotSize, label: 'Acres' }] : []),
  { value: props.listing.yearBuilt, label: 'Year Built' },
])
</script>

<template>
  <section class="relative bg-realty-cream overflow-hidden py-20 md:py-28 lg:py-32">

    <!-- Giant decorative letter -->
    <div class="absolute top-16 -right-12 lg:right-0 pointer-events-none select-none overflow-hidden">
      <span class="neg font-display font-extrabold text-[12rem] sm:text-[16rem] md:text-[20rem] lg:text-[26rem] leading-none text-realty-dark/[0.018]">
        {{ listing.neighborhood.charAt(0) }}.
      </span>
    </div>

    <div class="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

      <!-- Eyebrow -->
      <div class="flex items-center gap-3 mb-6" data-aos="fade-up">
        <div class="w-2 h-2 rounded-full bg-realty-gold" />
        <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
          Property Details
        </p>
      </div>

      <!-- Heading -->
      <h2
        class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2.4rem] sm:text-[3.2rem] md:text-[4.2rem] lg:text-[5rem] mb-4"
        data-aos="fade-up"
      >
        About This <span class="gradient-text">Property</span>
      </h2>

      <!-- Gold line -->
      <div class="h-[2px] w-20 md:w-28 bg-realty-gold mt-4 mb-12 md:mb-16 rounded-full" data-aos="fade-right" data-aos-delay="100" />

      <!-- Grid -->
      <div class="grid lg:grid-cols-12 gap-10 lg:gap-16">

        <!-- Left: Image + Description + features -->
        <div class="lg:col-span-7">

          <!-- Property image -->
          <div class="relative mb-10" data-aos="fade-up">
            <div class="relative rounded-2xl overflow-hidden shadow-2xl shadow-realty-dark/10">
              <NuxtImg
                :src="listing.gallery[1] || listing.image"
                :alt="listing.name"
                class="w-full h-[300px] sm:h-[380px] md:h-[440px] object-cover"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-realty-dark/30 via-transparent to-transparent" />

              <!-- Floating category pill -->
              <div class="absolute top-5 left-5 bg-white/90 backdrop-blur-sm rounded-full px-4 py-1.5 shadow-lg">
                <span class="font-display font-semibold text-realty-dark text-[10px] tracking-[0.12em] uppercase leading-none capitalize">
                  {{ listing.category }}
                </span>
              </div>
            </div>

            <!-- Corner accent -->
            <div class="absolute -top-3 -left-3 w-24 h-24 border-l-2 border-t-2 border-realty-gold/20 rounded-tl-2xl pointer-events-none" />
          </div>

          <p
            class="text-realty-dark/55 text-[15px] md:text-[16px] leading-[1.85] max-w-[580px] mb-10"
            data-aos="fade-up"
          >
            {{ listing.description }}
          </p>

          <!-- Features grid -->
          <div data-aos="fade-up" data-aos-delay="100">
            <p class="text-realty-dark/30 text-[10px] tracking-[0.2em] uppercase font-display font-medium mb-5">
              Key Features
            </p>
            <div class="grid grid-cols-2 gap-x-8 gap-y-4">
              <div
                v-for="feature in listing.features"
                :key="feature"
                class="flex items-center gap-3 group"
              >
                <div class="w-1.5 h-1.5 rounded-full bg-realty-gold shrink-0" />
                <span class="text-realty-dark/50 text-[13px] font-display tracking-wide group-hover:text-realty-dark transition-colors duration-300">
                  {{ feature }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Stats card + CTA -->
        <div class="lg:col-span-5" data-aos="fade-left" data-aos-delay="150">
          <div class="relative">
            <!-- Decorative border -->
            <div class="absolute -top-3 -right-3 w-24 h-24 border-r-2 border-t-2 border-realty-gold/20 rounded-tr-2xl pointer-events-none" />

            <div class="bg-white rounded-2xl p-7 md:p-8 shadow-xl shadow-realty-dark/5 border border-realty-dark/[0.04]">

              <!-- Stats grid -->
              <div class="grid grid-cols-2 gap-6 mb-8">
                <div
                  v-for="stat in stats"
                  :key="stat.label"
                  class="detail-stat"
                >
                  <span class="neg font-display font-bold text-realty-dark text-2xl md:text-[1.7rem] leading-none">
                    {{ stat.value }}
                  </span>
                  <p class="text-realty-dark/25 text-[9px] font-display tracking-[0.15em] uppercase mt-1.5">
                    {{ stat.label }}
                  </p>
                </div>
              </div>

              <div class="h-px w-full bg-realty-dark/[0.06] mb-8" />

              <!-- Price recap -->
              <div class="mb-8">
                <p class="text-realty-dark/30 text-[10px] tracking-[0.15em] uppercase font-display mb-1">Listed at</p>
                <span class="neg font-display font-bold text-realty-dark text-3xl leading-none">
                  ${{ listing.price }}
                </span>
              </div>

              <!-- CTAs -->
              <NuxtLink
                to="/contact"
                class="group w-full inline-flex items-center justify-center gap-3 btn-glow text-white text-[11px]
                       font-display font-semibold tracking-[0.15em] uppercase px-8 py-4 rounded-full mb-3"
              >
                Schedule Tour
                <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </NuxtLink>
              <a
                href="tel:+17135550100"
                class="w-full inline-flex items-center justify-center gap-2 text-realty-dark/30 text-[11px] font-display
                       tracking-[0.12em] uppercase hover:text-realty-dark transition-colors duration-300 py-3"
              >
                <svg class="w-4 h-4 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                Call (713) 555-0100
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.detail-stat {
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.detail-stat:hover {
  transform: translateY(-3px);
}
</style>
