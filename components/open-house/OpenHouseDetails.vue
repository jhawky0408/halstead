<script setup lang="ts">
import type { Listing } from '~/composables/useListings'

defineProps<{
  listing: Listing
}>()
</script>

<template>
  <section class="relative bg-realty-surface overflow-hidden">
    <!-- Ambient glow -->
    <div class="absolute -top-32 right-1/4 w-[500px] h-[500px] bg-realty-gold/[0.04] rounded-full blur-[180px] pointer-events-none" />

    <div class="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-20 md:py-28">
      <div class="grid lg:grid-cols-5 gap-10 lg:gap-16">

        <!-- Left: Description & Features (3 cols) -->
        <div class="lg:col-span-3">
          <!-- Description -->
          <div class="mb-12" data-aos="fade-up">
            <div class="flex items-center gap-3 mb-5">
              <div class="w-2 h-2 rounded-full bg-realty-gold" />
              <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
                About This Property
              </p>
            </div>

            <h2 class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2rem] sm:text-[2.6rem] md:text-[3rem] mb-6">
              Property <span class="gradient-text">Details</span>
            </h2>

            <p class="text-realty-dark/50 text-[15px] md:text-base leading-[1.95]">
              {{ listing.description }}
            </p>
          </div>

          <!-- Features grid -->
          <div data-aos="fade-up" data-aos-delay="100">
            <h3 class="font-display font-bold text-realty-dark text-lg mb-6">Key Features</h3>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div
                v-for="feature in listing.features"
                :key="feature"
                class="flex items-center gap-3 bg-white rounded-xl px-4 py-3.5 border border-realty-dark/[0.05]"
              >
                <div class="w-2 h-2 rounded-full bg-realty-gold/60 shrink-0" />
                <span class="text-realty-dark/60 text-sm">{{ feature }}</span>
              </div>
            </div>
          </div>

          <!-- Neighborhood -->
          <div class="mt-12" data-aos="fade-up" data-aos-delay="150">
            <h3 class="font-display font-bold text-realty-dark text-lg mb-4">The Neighborhood</h3>
            <p class="text-realty-dark/50 text-[15px] leading-[1.85] mb-6">
              {{ listing.neighborhoodDesc }}
            </p>
          </div>
        </div>

        <!-- Right: Scores & Quick Info (2 cols) -->
        <div class="lg:col-span-2">
          <!-- Property quick info card -->
          <div
            class="bg-white rounded-2xl p-7 border border-realty-dark/[0.06] shadow-card mb-6"
            data-aos="fade-left"
          >
            <h3 class="font-display font-bold text-realty-dark text-lg mb-5">Property Overview</h3>

            <div class="space-y-4">
              <div class="flex justify-between items-center py-2.5 border-b border-realty-dark/[0.05]">
                <span class="text-realty-dark/40 text-sm">Address</span>
                <span class="text-realty-dark font-medium text-sm text-right">{{ listing.address }}</span>
              </div>
              <div class="flex justify-between items-center py-2.5 border-b border-realty-dark/[0.05]">
                <span class="text-realty-dark/40 text-sm">Neighborhood</span>
                <span class="text-realty-dark font-medium text-sm">{{ listing.neighborhood }}</span>
              </div>
              <div class="flex justify-between items-center py-2.5 border-b border-realty-dark/[0.05]">
                <span class="text-realty-dark/40 text-sm">Type</span>
                <span class="text-realty-dark font-medium text-sm capitalize">{{ listing.category }}</span>
              </div>
              <div class="flex justify-between items-center py-2.5 border-b border-realty-dark/[0.05]">
                <span class="text-realty-dark/40 text-sm">Bedrooms</span>
                <span class="text-realty-dark font-medium text-sm">{{ listing.beds }}</span>
              </div>
              <div class="flex justify-between items-center py-2.5 border-b border-realty-dark/[0.05]">
                <span class="text-realty-dark/40 text-sm">Bathrooms</span>
                <span class="text-realty-dark font-medium text-sm">{{ listing.baths }}</span>
              </div>
              <div class="flex justify-between items-center py-2.5 border-b border-realty-dark/[0.05]">
                <span class="text-realty-dark/40 text-sm">Square Feet</span>
                <span class="text-realty-dark font-medium text-sm">{{ listing.sqft }}</span>
              </div>
              <div v-if="listing.lotSize" class="flex justify-between items-center py-2.5 border-b border-realty-dark/[0.05]">
                <span class="text-realty-dark/40 text-sm">Lot Size</span>
                <span class="text-realty-dark font-medium text-sm">{{ listing.lotSize }} acres</span>
              </div>
              <div class="flex justify-between items-center py-2.5 border-b border-realty-dark/[0.05]">
                <span class="text-realty-dark/40 text-sm">Year Built</span>
                <span class="text-realty-dark font-medium text-sm">{{ listing.yearBuilt }}</span>
              </div>
              <div class="flex justify-between items-center py-2.5">
                <span class="text-realty-dark/40 text-sm">Asking Price</span>
                <span class="text-realty-dark font-display font-bold text-lg">${{ listing.price }}</span>
              </div>
            </div>
          </div>

          <!-- Neighborhood scores -->
          <div
            class="bg-white rounded-2xl p-7 border border-realty-dark/[0.06] shadow-card"
            data-aos="fade-left"
            data-aos-delay="100"
          >
            <h3 class="font-display font-bold text-realty-dark text-lg mb-5">Neighborhood Scores</h3>

            <div class="space-y-5">
              <!-- Walk Score -->
              <div>
                <div class="flex justify-between items-center mb-2">
                  <span class="text-realty-dark/50 text-sm">Walk Score</span>
                  <span class="text-realty-dark font-display font-bold">{{ listing.walkScore }}</span>
                </div>
                <div class="h-2 bg-realty-surface rounded-full overflow-hidden">
                  <div
                    class="h-full bg-gradient-to-r from-realty-bronze to-realty-gold rounded-full transition-all duration-1000"
                    :style="{ width: `${listing.walkScore}%` }"
                  />
                </div>
              </div>

              <!-- Transit Score -->
              <div>
                <div class="flex justify-between items-center mb-2">
                  <span class="text-realty-dark/50 text-sm">Transit Score</span>
                  <span class="text-realty-dark font-display font-bold">{{ listing.transitScore }}</span>
                </div>
                <div class="h-2 bg-realty-surface rounded-full overflow-hidden">
                  <div
                    class="h-full bg-gradient-to-r from-realty-bronze to-realty-gold rounded-full transition-all duration-1000"
                    :style="{ width: `${listing.transitScore}%` }"
                  />
                </div>
              </div>

              <!-- Dining Score -->
              <div>
                <div class="flex justify-between items-center mb-2">
                  <span class="text-realty-dark/50 text-sm">Dining & Entertainment</span>
                  <span class="text-realty-dark font-display font-bold">{{ listing.diningScore }}</span>
                </div>
                <div class="h-2 bg-realty-surface rounded-full overflow-hidden">
                  <div
                    class="h-full bg-gradient-to-r from-realty-bronze to-realty-gold rounded-full transition-all duration-1000"
                    :style="{ width: `${listing.diningScore}%` }"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
