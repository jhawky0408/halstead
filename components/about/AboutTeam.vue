<script setup lang="ts">
const credentials = [
  { label: 'CLHMS', desc: 'Certified Luxury Home Marketing Specialist' },
  { label: 'CRS', desc: 'Certified Residential Specialist' },
  { label: 'ABR', desc: 'Accredited Buyer\'s Representative' },
]

const specialties = [
  'River Oaks', 'Memorial', 'West University', 'The Heights',
  'Tanglewood', 'Upper Kirby', 'Museum District', 'Montrose',
]
</script>

<template>
  <section class="relative overflow-hidden bg-realty-surface py-20 md:py-28 lg:py-32">

    <div class="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

      <div class="flex items-center gap-3 mb-4" data-aos="fade-up">
        <div class="accent-line"></div>
        <span class="eyebrow">About Me</span>
      </div>

      <h2 class="neg font-display text-4xl md:text-5xl lg:text-6xl text-realty-dark mb-14 md:mb-20" data-aos="fade-up">
        Meet <span class="gradient-text">Jordan</span>
      </h2>

      <div class="grid lg:grid-cols-2 gap-10 lg:gap-16">
        <!-- Photo side -->
        <div class="relative" data-aos="fade-right">
          <div class="relative rounded-2xl overflow-hidden shadow-warm-lg">
            <NuxtImg
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=85"
              alt="Jordan Halstead"
              class="w-full h-[500px] md:h-[600px] object-cover object-top"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-realty-dark/50 via-transparent to-transparent" />

            <div class="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <p class="text-realty-gold-light text-[9px] tracking-[0.2em] uppercase font-semibold mb-1.5">
                Luxury Real Estate Advisor
              </p>
              <h3 class="neg font-display text-white font-semibold text-3xl md:text-4xl mb-2">
                Jordan Halstead
              </h3>
              <p class="text-white/50 text-sm leading-relaxed max-w-md">
                Over 10 years of luxury real estate expertise in Houston's most prestigious neighborhoods, with $200M+ in career sales.
              </p>
            </div>
          </div>
        </div>

        <!-- Content side -->
        <div class="flex flex-col justify-center" data-aos="fade-left">
          <!-- Credentials -->
          <div class="mb-10">
            <h3 class="neg font-display text-realty-dark font-semibold text-lg mb-5">Credentials & Designations</h3>
            <div class="space-y-3">
              <div
                v-for="cred in credentials"
                :key="cred.label"
                class="flex items-start gap-4 bg-white rounded-xl p-4 border border-realty-dark/[0.06] shadow-sm"
              >
                <div class="shrink-0 w-12 h-12 rounded-xl bg-realty-cream flex items-center justify-center">
                  <span class="text-xs font-display font-bold text-realty-gold">{{ cred.label }}</span>
                </div>
                <div>
                  <span class="text-sm font-semibold text-realty-dark">{{ cred.label }}</span>
                  <p class="text-realty-muted text-xs mt-0.5">{{ cred.desc }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Neighborhood specialties -->
          <div>
            <h3 class="neg font-display text-realty-dark font-semibold text-lg mb-5">Houston Neighborhood Expertise</h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="area in specialties"
                :key="area"
                class="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 text-sm text-realty-dark/70 border border-realty-dark/[0.06] shadow-sm"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-realty-gold"></span>
                {{ area }}
              </span>
            </div>
          </div>

          <!-- Contact link -->
          <div class="mt-10">
            <NuxtLink
              to="/contact"
              class="inline-flex items-center gap-3 text-sm font-medium text-realty-dark/50 hover:text-realty-dark transition-colors border border-realty-dark/15 hover:border-realty-gold/40 px-6 py-3 rounded-full"
            >
              Work With Me <span>&rarr;</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
