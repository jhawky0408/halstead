<script setup lang="ts">
import type { Listing } from '~/composables/useListings'

defineProps<{
  listing: Listing
}>()

const scrollToForm = () => {
  document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section class="relative bg-realty-cream overflow-hidden">
    <!-- Ambient glow -->
    <div class="absolute top-20 left-1/4 w-[600px] h-[600px] bg-realty-gold/[0.04] rounded-full blur-[180px] pointer-events-none" />

    <div class="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-20 md:py-28">
      <div class="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <!-- Left: Agent photo -->
        <div data-aos="fade-right">
          <div class="relative">
            <!-- Decorative border -->
            <div class="absolute -top-3 -left-3 w-32 h-32 border-l-2 border-t-2 border-realty-gold/20 rounded-tl-2xl pointer-events-none" />

            <div class="relative bg-white/[0.04] rounded-2xl overflow-hidden border border-realty-dark/[0.06] shadow-card">
              <img
                src="/images/agent-img2.png"
                alt="Jordan Halstead"
                class="w-full aspect-[4/5] object-cover"
                loading="lazy"
              />
              <!-- Gradient overlay -->
              <div class="absolute inset-0 bg-gradient-to-t from-realty-dark/40 via-transparent to-transparent" />

              <!-- Name overlay -->
              <div class="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 class="neg font-display text-white font-bold text-2xl md:text-3xl mb-1">Jordan Halstead</h3>
                <p class="text-white/40 text-[10px] font-display tracking-[.2em] uppercase">Luxury Real Estate Advisor</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Agent info -->
        <div>
          <div class="flex items-center gap-3 mb-5" data-aos="fade-up">
            <div class="w-2 h-2 rounded-full bg-realty-gold" />
            <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
              Your Agent
            </p>
          </div>

          <h2
            class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2rem] sm:text-[2.6rem] md:text-[3rem] mb-5"
            data-aos="fade-up"
            data-aos-delay="50"
          >
            Let's Find Your <span class="gradient-text">Perfect Home</span>
          </h2>

          <p
            class="text-realty-dark/40 text-[15px] md:text-base leading-[1.85] max-w-md mb-8"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            With over 10 years of experience in Houston's luxury market and $200M+ in sales, I provide
            personalized guidance for every client. Whether this is your first home or your fifth, I'm here to
            make the process seamless.
          </p>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-4 mb-8" data-aos="fade-up" data-aos-delay="150">
            <div class="text-center">
              <span class="neg font-display font-bold text-realty-dark text-2xl md:text-3xl leading-none">$200M<span class="text-realty-gold text-base">+</span></span>
              <p class="text-realty-dark/30 text-[9px] tracking-[.15em] uppercase mt-1">In Sales</p>
            </div>
            <div class="text-center border-l border-realty-dark/[0.06]">
              <span class="neg font-display font-bold text-realty-dark text-2xl md:text-3xl leading-none">150<span class="text-realty-gold text-base">+</span></span>
              <p class="text-realty-dark/30 text-[9px] tracking-[.15em] uppercase mt-1">Families</p>
            </div>
            <div class="text-center border-l border-realty-dark/[0.06]">
              <span class="neg font-display font-bold text-realty-dark text-2xl md:text-3xl leading-none">10<span class="text-realty-gold text-base">yr</span></span>
              <p class="text-realty-dark/30 text-[9px] tracking-[.15em] uppercase mt-1">Experience</p>
            </div>
          </div>

          <!-- Credentials -->
          <div class="flex flex-wrap gap-2 mb-8" data-aos="fade-up" data-aos-delay="200">
            <span class="bg-realty-surface text-realty-dark/50 text-[10px] tracking-[.1em] uppercase px-3 py-1.5 rounded-full border border-realty-dark/[0.05]">
              CLHMS Certified
            </span>
            <span class="bg-realty-surface text-realty-dark/50 text-[10px] tracking-[.1em] uppercase px-3 py-1.5 rounded-full border border-realty-dark/[0.05]">
              HAR Top Producer
            </span>
            <span class="bg-realty-surface text-realty-dark/50 text-[10px] tracking-[.1em] uppercase px-3 py-1.5 rounded-full border border-realty-dark/[0.05]">
              Luxury Specialist
            </span>
          </div>

          <!-- CTA -->
          <div class="flex flex-wrap items-center gap-4" data-aos="fade-up" data-aos-delay="250">
            <button
              @click="scrollToForm"
              class="group inline-flex items-center justify-center gap-3 btn-glow text-white text-[11px]
                     font-display font-semibold tracking-[0.15em] uppercase px-6 sm:px-8 py-4 rounded-full w-full sm:w-auto"
            >
              Schedule Private Tour
              <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <a
              href="tel:+17135550100"
              class="group inline-flex items-center gap-2 text-realty-dark/30 text-[11px] font-display
                     tracking-[0.12em] uppercase hover:text-realty-dark/60 transition-colors duration-300"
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
  </section>
</template>
