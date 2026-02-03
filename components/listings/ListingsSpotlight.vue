<script setup lang="ts">
const features = [
  '5 Bedrooms, 4 Baths',
  '6,200 Square Feet',
  'Pool & Outdoor Kitchen',
  '3-Car Garage',
  'Chef\'s Kitchen',
  'Wine Cellar',
]
</script>

<template>
  <section class="relative overflow-hidden bg-realty-surface py-20 md:py-28 lg:py-32">

    <div class="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

      <div class="flex items-center gap-3 mb-4" data-aos="fade-up">
        <div class="accent-line"></div>
        <span class="eyebrow">Featured Property</span>
      </div>

      <div class="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">

        <!-- Image column -->
        <div class="lg:col-span-7 relative" data-aos="fade-right">
          <div class="relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-warm-lg">
            <NuxtImg
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000&q=85"
              alt="River Oaks Estate"
              class="w-full h-[380px] sm:h-[440px] md:h-[500px] lg:h-[560px] object-cover"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-realty-dark/60 via-transparent to-transparent" />
            <div class="absolute inset-0 bg-gradient-to-r from-realty-dark/30 via-transparent to-transparent" />
          </div>

          <!-- Floating stat card -->
          <div class="absolute -bottom-6 right-4 sm:right-8 lg:-right-4 z-20" data-aos="fade-up" data-aos-delay="300">
            <div class="bg-white rounded-2xl px-5 py-4 shadow-warm-md border border-realty-dark/[0.04]">
              <div class="flex items-center gap-4">
                <div class="w-11 h-11 rounded-xl bg-realty-gold/10 flex items-center justify-center">
                  <svg class="w-5 h-5 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <div>
                  <span class="neg font-display font-bold text-realty-dark text-2xl leading-none">Top 1%</span>
                  <p class="text-realty-dark/35 text-[9px] tracking-wide mt-0.5">Luxury Agent</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Content column -->
        <div class="lg:col-span-5" data-aos="fade-left" data-aos-delay="150">

          <h2 class="neg font-display font-extrabold text-realty-dark text-3xl sm:text-4xl md:text-5xl leading-[1.05] mb-3">
            River Oaks <span class="gradient-text">Estate</span>
          </h2>

          <p class="text-realty-dark/25 text-[10px] font-display tracking-[0.2em] uppercase mb-5">
            3421 River Oaks Boulevard, Houston
          </p>

          <span class="neg font-display font-bold text-realty-gold text-3xl md:text-4xl leading-none block mb-8">
            $8,950,000
          </span>

          <p class="text-realty-dark/45 text-[15px] leading-[1.85] mb-8 max-w-[440px]">
            This stunning River Oaks estate offers resort-style living in Houston's most prestigious neighborhood. Meticulously renovated with the finest materials, featuring soaring ceilings, seamless indoor-outdoor living, and a chef's kitchen designed for entertaining.
          </p>

          <!-- Features -->
          <div class="grid grid-cols-2 gap-x-6 gap-y-3 mb-10">
            <div
              v-for="feature in features"
              :key="feature"
              class="flex items-center gap-2.5"
            >
              <div class="w-1 h-1 rounded-full bg-realty-gold" />
              <span class="text-realty-dark/40 text-[11px] font-display tracking-wide">{{ feature }}</span>
            </div>
          </div>

          <NuxtLink
            to="/contact"
            class="group inline-flex items-center gap-3 btn-glow text-white text-[11px]
                   font-display font-semibold tracking-[0.15em] uppercase px-8 py-4 rounded-full"
          >
            Schedule Viewing
            <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
