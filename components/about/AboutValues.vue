<script setup lang="ts">
const values = [
  {
    num: '01',
    icon: 'shield',
    title: 'Integrity',
    description: 'Transparent, honest guidance at every stage of your real estate journey.',
  },
  {
    num: '02',
    icon: 'chart',
    title: 'Expertise',
    description: "Deep knowledge of Houston's luxury neighborhoods and market trends.",
  },
  {
    num: '03',
    icon: 'star',
    title: 'White-Glove Service',
    description: 'Personalized attention and concierge-level care for every client.',
  },
  {
    num: '04',
    icon: 'trophy',
    title: 'Proven Results',
    description: 'Consistently exceeding expectations with strategic negotiation and marketing.',
  },
]
</script>

<template>
  <section class="relative overflow-hidden bg-realty-cream py-20 md:py-28 lg:py-32">

    <div class="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

      <div class="flex items-center gap-3 mb-4" data-aos="fade-up">
        <div class="accent-line"></div>
        <span class="eyebrow">What Drives Me</span>
      </div>

      <h2 class="neg font-display text-4xl md:text-5xl lg:text-6xl text-realty-dark mb-14 md:mb-20" data-aos="fade-up">
        My <span class="gradient-text">Values</span>
      </h2>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-y-16 md:gap-y-20 gap-x-8 md:gap-x-12">
        <div
          v-for="(value, i) in values"
          :key="value.title"
          class="group relative"
          data-aos="fade-up"
          :data-aos-delay="i * 120"
        >
          <!-- Vertical divider -->
          <div
            class="absolute -left-4 md:-left-6 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-realty-dark/[0.06] to-transparent"
            :class="[
              i === 0 ? 'hidden' : '',
              i === 2 ? 'hidden lg:block' : '',
            ]"
          />

          <!-- Number -->
          <span class="block text-5xl font-display font-bold gradient-text mb-4">{{ value.num }}</span>

          <!-- Icon -->
          <div class="mb-5 w-10 h-10 rounded-xl bg-realty-dark/[0.03] border border-realty-dark/[0.06] flex items-center justify-center group-hover:bg-realty-gold/10 group-hover:border-realty-gold/20 transition-all duration-500">
            <svg v-if="value.icon === 'shield'" class="w-[18px] h-[18px] text-realty-gold group-hover:text-realty-gold-light transition-colors duration-500" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
            </svg>
            <svg v-else-if="value.icon === 'chart'" class="w-[18px] h-[18px] text-realty-gold group-hover:text-realty-gold-light transition-colors duration-500" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
            </svg>
            <svg v-else-if="value.icon === 'star'" class="w-[18px] h-[18px] text-realty-gold group-hover:text-realty-gold-light transition-colors duration-500" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
            </svg>
            <svg v-else class="w-[18px] h-[18px] text-realty-gold group-hover:text-realty-gold-light transition-colors duration-500" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 3h14M5 3v4a7 7 0 007 7m-7-7H3m16 0h-2m2 0v4a7 7 0 01-7 7m0 0v3m-4 0h8"/>
            </svg>
          </div>

          <!-- Title -->
          <h3 class="neg font-display text-realty-dark font-semibold text-lg mb-2">{{ value.title }}</h3>

          <!-- Description -->
          <p class="text-realty-muted text-[10px] md:text-[11px] tracking-[0.1em] leading-relaxed mb-5">
            {{ value.description }}
          </p>

          <!-- Animated underline -->
          <div class="relative h-px w-full bg-realty-dark/[0.04] overflow-hidden rounded-full">
            <div class="absolute inset-y-0 left-0 w-0 group-hover:w-full bg-gradient-to-r from-realty-gold/70 via-realty-gold/40 to-transparent transition-all duration-700 ease-out rounded-full" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
