<script setup lang="ts">
import type { Listing } from '~/composables/useListings'

defineProps<{
  listing: Listing
}>()
</script>

<template>
  <section class="relative bg-realty-dark">
    <div class="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-6 md:py-8">
      <div class="flex flex-wrap items-center justify-between gap-y-4">
        <!-- Stats -->
        <div class="flex flex-wrap items-center gap-x-6 md:gap-x-10 gap-y-3">
          <div class="flex items-center gap-2.5">
            <svg class="w-5 h-5 text-realty-gold/60" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
            <div>
              <span class="text-white font-display font-bold text-lg leading-none">{{ listing.beds }}</span>
              <span class="text-white/30 text-[10px] tracking-[.15em] uppercase ml-1.5">Beds</span>
            </div>
          </div>

          <div class="w-px h-8 bg-white/10 hidden sm:block" />

          <div class="flex items-center gap-2.5">
            <svg class="w-5 h-5 text-realty-gold/60" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <span class="text-white font-display font-bold text-lg leading-none">{{ listing.baths }}</span>
              <span class="text-white/30 text-[10px] tracking-[.15em] uppercase ml-1.5">Baths</span>
            </div>
          </div>

          <div class="w-px h-8 bg-white/10 hidden sm:block" />

          <div class="flex items-center gap-2.5">
            <svg class="w-5 h-5 text-realty-gold/60" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
            </svg>
            <div>
              <span class="text-white font-display font-bold text-lg leading-none">{{ listing.sqft }}</span>
              <span class="text-white/30 text-[10px] tracking-[.15em] uppercase ml-1.5">Sq Ft</span>
            </div>
          </div>

          <div v-if="listing.lotSize" class="w-px h-8 bg-white/10 hidden md:block" />

          <div v-if="listing.lotSize" class="hidden md:flex items-center gap-2.5">
            <svg class="w-5 h-5 text-realty-gold/60" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 6.75V15m0-8.25H4.125c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h15.75c.621 0 1.125-.504 1.125-1.125V8.625c0-.621-.504-1.125-1.125-1.125H15M9 6.75V3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V6.75M9 6.75h6" />
            </svg>
            <div>
              <span class="text-white font-display font-bold text-lg leading-none">{{ listing.lotSize }}</span>
              <span class="text-white/30 text-[10px] tracking-[.15em] uppercase ml-1.5">Acres</span>
            </div>
          </div>

          <div class="w-px h-8 bg-white/10 hidden md:block" />

          <div class="hidden md:flex items-center gap-2.5">
            <svg class="w-5 h-5 text-realty-gold/60" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
            </svg>
            <div>
              <span class="text-white font-display font-bold text-lg leading-none">{{ listing.yearBuilt }}</span>
              <span class="text-white/30 text-[10px] tracking-[.15em] uppercase ml-1.5">Built</span>
            </div>
          </div>
        </div>

        <!-- Open house date pill -->
        <div class="flex items-center gap-3 bg-realty-gold/10 border border-realty-gold/20 rounded-full px-5 py-2.5">
          <div class="w-2 h-2 bg-realty-gold rounded-full animate-pulse" />
          <span class="text-realty-gold text-[10px] font-display font-semibold tracking-[.2em] uppercase">
            Open House · Sat & Sun 1–4 PM
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
