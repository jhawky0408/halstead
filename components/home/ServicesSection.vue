<script setup lang="ts">
const services = [
  {
    numeral: 'I',
    title: 'Luxury Buying',
    desc: 'Navigate the premium market with expert guidance, from prestigious estates to waterfront properties.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
  },
  {
    numeral: 'II',
    title: 'Premium Selling',
    desc: 'Strategic marketing and staging to maximize your property\'s value in Houston\'s competitive luxury landscape.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
  },
  {
    numeral: 'III',
    title: 'Investment Properties',
    desc: 'Identify high-yield opportunities across residential and commercial portfolios to grow your wealth.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
  },
  {
    numeral: 'IV',
    title: 'Relocation Services',
    desc: 'Personalized neighborhood tours, community insights, and end-to-end support for your move.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
  },
]

const loaded = ref(false)

onMounted(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        loaded.value = true
        observer.disconnect()
      }
    },
    { threshold: 0.05 }
  )
  const el = document.querySelector('.services-section')
  if (el) observer.observe(el)
})
</script>

<template>
  <section class="services-section relative bg-realty-cream overflow-hidden">

    <div class="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 pt-20 md:pt-28 lg:pt-32 pb-20 md:pb-28 lg:pb-32">

      <!-- ═══════════════ HEADING ═══════════════ -->
      <div
        class="flex items-center gap-3 mb-6 transition-all duration-1000"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
      >
        <div class="w-2 h-2 rounded-full bg-realty-gold" />
        <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
          My Expertise
        </p>
      </div>

      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 md:mb-18 lg:mb-20">
        <h2
          class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2rem] sm:text-[2.6rem] md:text-[3.4rem] lg:text-[4rem] xl:text-[4.6rem]
                 transition-all duration-1000 delay-150"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
        >
          How I Can <span class="gradient-text">Help</span>
        </h2>

        <p
          class="text-realty-dark/35 text-[14px] leading-[1.85] font-light max-w-[340px] lg:text-right lg:pb-2
                 transition-all duration-1000 delay-300"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
        >
          Every client deserves a tailored strategy. Here's how I deliver results across every aspect of luxury real estate.
        </p>
      </div>

      <!-- ═══════════════ MAGAZINE GRID ═══════════════ -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">

        <!-- Card I — tall left -->
        <div
          class="service-card group relative overflow-hidden md:row-span-2 transition-all duration-[1200ms] delay-[300ms]"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
        >
          <div class="relative h-[420px] sm:h-[480px] md:h-full md:min-h-[640px] lg:min-h-[720px]">
            <NuxtImg
              :src="services[0].image"
              :alt="services[0].title"
              class="absolute inset-0 w-full h-full object-cover service-image"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-realty-dark/80 via-realty-dark/15 to-transparent" />
            <div class="absolute inset-0 bg-gradient-to-r from-realty-dark/20 to-transparent" />

            <!-- Numeral watermark -->
            <span class="absolute top-6 left-7 md:top-8 md:left-9 font-display font-light text-white/[0.08] text-[7rem] md:text-[9rem] lg:text-[11rem] leading-none pointer-events-none select-none">
              {{ services[0].numeral }}
            </span>

            <!-- Content -->
            <div class="absolute bottom-0 left-0 right-0 p-6 md:p-8 lg:p-10">
              <span class="text-realty-gold text-[12px] md:text-[13px] font-display tracking-[.15em]">
                {{ services[0].numeral }}.
              </span>
              <h3 class="neg font-display font-extrabold text-white text-[1.5rem] sm:text-[1.8rem] md:text-[2rem] lg:text-[2.4rem] uppercase tracking-[.04em] leading-[1.1] mt-2 mb-3 md:mb-4">
                {{ services[0].title }}
              </h3>
              <p class="text-white/45 text-[13px] md:text-[14px] leading-[1.8] font-light max-w-[360px] service-desc">
                {{ services[0].desc }}
              </p>

              <!-- Arrow link -->
              <div class="mt-5 md:mt-6 flex items-center gap-3 service-link">
                <span class="text-white/50 text-[10px] font-semibold tracking-[.25em] uppercase group-hover:text-white transition-colors duration-400">
                  Learn More
                </span>
                <div class="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center group-hover:bg-white/10 group-hover:border-white/30 transition-all duration-400">
                  <svg class="w-3.5 h-3.5 text-white/50 group-hover:text-white transition-colors duration-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Card II — top right -->
        <div
          class="service-card group relative overflow-hidden transition-all duration-[1200ms] delay-[450ms]"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
        >
          <div class="relative h-[320px] sm:h-[340px] md:h-full md:min-h-[310px] lg:min-h-[350px]">
            <NuxtImg
              :src="services[1].image"
              :alt="services[1].title"
              class="absolute inset-0 w-full h-full object-cover service-image"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-realty-dark/80 via-realty-dark/20 to-realty-dark/5" />

            <span class="absolute top-5 right-6 md:top-6 md:right-7 font-display font-light text-white/[0.08] text-[5rem] md:text-[6rem] leading-none pointer-events-none select-none">
              {{ services[1].numeral }}
            </span>

            <div class="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <span class="text-realty-gold text-[12px] font-display tracking-[.15em]">
                {{ services[1].numeral }}.
              </span>
              <h3 class="neg font-display font-extrabold text-white text-[1.3rem] sm:text-[1.5rem] md:text-[1.7rem] uppercase tracking-[.04em] leading-[1.1] mt-2 mb-3">
                {{ services[1].title }}
              </h3>
              <p class="text-white/45 text-[13px] leading-[1.8] font-light max-w-[320px] service-desc">
                {{ services[1].desc }}
              </p>
              <div class="mt-4 flex items-center gap-3 service-link">
                <span class="text-white/50 text-[10px] font-semibold tracking-[.25em] uppercase group-hover:text-white transition-colors duration-400">
                  Learn More
                </span>
                <div class="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center group-hover:bg-white/10 group-hover:border-white/30 transition-all duration-400">
                  <svg class="w-3.5 h-3.5 text-white/50 group-hover:text-white transition-colors duration-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Card III — bottom right -->
        <div
          class="service-card group relative overflow-hidden transition-all duration-[1200ms] delay-[600ms]"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
        >
          <div class="relative h-[320px] sm:h-[340px] md:h-full md:min-h-[310px] lg:min-h-[350px]">
            <NuxtImg
              :src="services[2].image"
              :alt="services[2].title"
              class="absolute inset-0 w-full h-full object-cover service-image"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-realty-dark/80 via-realty-dark/20 to-realty-dark/5" />

            <span class="absolute top-5 right-6 md:top-6 md:right-7 font-display font-light text-white/[0.08] text-[5rem] md:text-[6rem] leading-none pointer-events-none select-none">
              {{ services[2].numeral }}
            </span>

            <div class="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <span class="text-realty-gold text-[12px] font-display tracking-[.15em]">
                {{ services[2].numeral }}.
              </span>
              <h3 class="neg font-display font-extrabold text-white text-[1.3rem] sm:text-[1.5rem] md:text-[1.7rem] uppercase tracking-[.04em] leading-[1.1] mt-2 mb-3">
                {{ services[2].title }}
              </h3>
              <p class="text-white/45 text-[13px] leading-[1.8] font-light max-w-[320px] service-desc">
                {{ services[2].desc }}
              </p>
              <div class="mt-4 flex items-center gap-3 service-link">
                <span class="text-white/50 text-[10px] font-semibold tracking-[.25em] uppercase group-hover:text-white transition-colors duration-400">
                  Learn More
                </span>
                <div class="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center group-hover:bg-white/10 group-hover:border-white/30 transition-all duration-400">
                  <svg class="w-3.5 h-3.5 text-white/50 group-hover:text-white transition-colors duration-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Card IV — Full width bottom -->
      <div
        class="service-card service-card-wide group relative overflow-hidden mt-4 md:mt-5 transition-all duration-[1200ms] delay-[750ms]"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
      >
        <div class="relative h-[300px] sm:h-[320px] md:h-[340px] lg:h-[360px]">
          <NuxtImg
            :src="services[3].image"
            :alt="services[3].title"
            class="absolute inset-0 w-full h-full object-cover service-image"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-r from-realty-dark/75 via-realty-dark/35 to-realty-dark/10" />

          <span class="absolute top-6 right-8 md:top-8 md:right-12 font-display font-light text-white/[0.06] text-[6rem] md:text-[8rem] lg:text-[10rem] leading-none pointer-events-none select-none">
            {{ services[3].numeral }}
          </span>

          <!-- Horizontal layout for wide card -->
          <div class="absolute inset-0 flex items-end md:items-center p-6 md:p-10 lg:p-14">
            <div class="max-w-[540px]">
              <span class="text-realty-gold text-[12px] md:text-[13px] font-display tracking-[.15em]">
                {{ services[3].numeral }}.
              </span>
              <h3 class="neg font-display font-extrabold text-white text-[1.5rem] sm:text-[1.8rem] md:text-[2rem] lg:text-[2.2rem] uppercase tracking-[.04em] leading-[1.1] mt-2 mb-3 md:mb-4">
                {{ services[3].title }}
              </h3>
              <p class="text-white/45 text-[13px] md:text-[14px] leading-[1.8] font-light max-w-[400px] service-desc">
                {{ services[3].desc }}
              </p>
              <div class="mt-5 flex items-center gap-3 service-link">
                <span class="text-white/50 text-[10px] font-semibold tracking-[.25em] uppercase group-hover:text-white transition-colors duration-400">
                  Learn More
                </span>
                <div class="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center group-hover:bg-white/10 group-hover:border-white/30 transition-all duration-400">
                  <svg class="w-3.5 h-3.5 text-white/50 group-hover:text-white transition-colors duration-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ═══════════════ BOTTOM CTA ═══════════════ -->
      <div
        class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mt-14 md:mt-18 pt-10 md:pt-12 border-t border-realty-dark/[0.06]
               transition-all duration-1000 delay-[900ms]"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
      >
        <p class="text-realty-dark/35 text-[14px] leading-[1.85] font-light max-w-[380px]">
          Ready to make your next move? Let's build a strategy tailored to your goals.
        </p>

        <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <NuxtLink
            to="/contact"
            class="services-btn inline-flex items-center justify-center
                   bg-realty-dark text-realty-cream text-[10px] sm:text-[11px] font-semibold tracking-[.25em] uppercase
                   px-10 sm:px-12 py-[16px] sm:py-[18px] w-full sm:w-auto"
          >
            Get Started
          </NuxtLink>
          <NuxtLink
            to="/about"
            class="inline-flex items-center gap-2
                   text-realty-dark/30 text-[10px] sm:text-[11px] font-semibold tracking-[.2em] uppercase
                   hover:text-realty-dark transition-colors duration-300"
          >
            About Me
            <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </NuxtLink>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
.service-card {
  cursor: pointer;
}

.service-image {
  transition: transform 6s cubic-bezier(0.16, 1, 0.3, 1);
}
.service-card:hover .service-image {
  transform: scale(1.06);
}

.service-desc {
  transition: color 0.4s ease;
}
.service-card:hover .service-desc {
  color: rgba(255, 255, 255, 0.6);
}

.service-link {
  transition: transform 0.4s ease;
}
.service-card:hover .service-link {
  transform: translateX(4px);
}

/* ── CTA BUTTON ── */
.services-btn {
  transition: background 0.35s ease, transform 0.2s ease, box-shadow 0.35s ease;
}
.services-btn:hover {
  background: #333;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px -6px rgba(0, 0, 0, 0.3);
}
.services-btn:active {
  transform: translateY(0);
}
</style>