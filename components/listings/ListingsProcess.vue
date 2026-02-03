<script setup lang="ts">
const steps = [
  {
    num: '01',
    icon: 'search',
    title: 'Consultation',
    description: 'We meet to understand your goals, preferences, and timeline — I craft a personalized strategy just for you.',
  },
  {
    num: '02',
    icon: 'home',
    title: 'Property Search',
    description: 'A curated selection of homes matching your exact criteria, with private showings arranged at your convenience.',
  },
  {
    num: '03',
    icon: 'key',
    title: 'Close with Confidence',
    description: 'Expert negotiation, seamless coordination, and white-glove service through closing day and beyond.',
  },
]
</script>

<template>
  <section class="bg-realty-cream py-20 md:py-28 lg:py-32 overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

      <div class="flex items-center gap-3 mb-4" data-aos="fade-up">
        <div class="w-2 h-2 rounded-full bg-realty-gold" />
        <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
          The Process
        </p>
      </div>

      <h2 class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2.4rem] sm:text-[3.2rem] md:text-[4.2rem] lg:text-[5rem] mb-14 md:mb-20" data-aos="fade-up">
        How It <span class="gradient-text">Works</span>
      </h2>

      <div class="grid md:grid-cols-3 gap-6 md:gap-7">
        <div
          v-for="(step, i) in steps"
          :key="step.title"
          class="group relative bg-white rounded-2xl p-7 md:p-8 shadow-lg shadow-black/5 overflow-hidden"
          data-aos="fade-up"
          :data-aos-delay="i * 120"
        >
          <!-- Gold accent line -->
          <div class="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-realty-gold via-realty-gold-light to-realty-gold-glow" />

          <!-- Step number -->
          <span class="neg font-display font-extrabold text-[3.5rem] md:text-[4rem] leading-none text-realty-dark/[0.08] select-none block mb-3">
            {{ step.num }}
          </span>

          <!-- Icon -->
          <div class="mb-5 w-11 h-11 rounded-xl bg-realty-gold/10 flex items-center justify-center">
            <svg v-if="step.icon === 'search'" class="w-5 h-5 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <svg v-else-if="step.icon === 'home'" class="w-5 h-5 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
            </svg>
            <svg v-else class="w-5 h-5 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>
            </svg>
          </div>

          <h3 class="neg font-display text-realty-dark font-semibold text-xl mb-3">{{ step.title }}</h3>
          <p class="text-realty-dark/45 text-sm leading-relaxed mb-5">{{ step.description }}</p>

          <!-- Animated underline -->
          <div class="relative h-px w-full bg-realty-dark/[0.04] overflow-hidden rounded-full">
            <div class="absolute inset-y-0 left-0 w-0 group-hover:w-full bg-gradient-to-r from-realty-gold/70 via-realty-gold/40 to-transparent transition-all duration-700 ease-out rounded-full" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
