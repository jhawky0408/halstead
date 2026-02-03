<script setup lang="ts">
const credentials = [
  { label: 'CLHMS' },
  { label: 'Top 1%' },
  { label: '5-Star · 8 Years' },
  { label: 'DRE #01234567' },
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
    { threshold: 0.1 }
  )
  const el = document.querySelector('.about-section')
  if (el) observer.observe(el)
})
</script>

<template>
  <section class="about-section relative bg-realty-cream overflow-hidden">

    <!-- Giant decorative "J." in background -->
    <div class="absolute top-16 -right-12 lg:right-0 pointer-events-none select-none overflow-hidden">
      <span class="neg font-display font-extrabold text-[12rem] sm:text-[16rem] md:text-[20rem] lg:text-[26rem] leading-none text-realty-dark/[0.018]">
        J.
      </span>
    </div>

    <div class="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

      <!-- ═══════════════ TOP: EDITORIAL HEADLINE (original style) ═══════════════ -->
      <div class="pt-20 md:pt-28 lg:pt-36 pb-14 md:pb-20">

        <!-- Eyebrow -->
        <div
          class="flex items-center gap-3 mb-10 md:mb-14 transition-all duration-1000"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
        >
          <div class="w-2 h-2 rounded-full bg-realty-gold" />
          <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
            About Jordan Halstead
          </p>
        </div>

        <!-- Headline -->
        <div
          class="transition-all duration-1000 delay-150"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
        >
          <h2 class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2.4rem] sm:text-[3.2rem] md:text-[4.2rem] lg:text-[5rem] xl:text-[5.8rem]">
            I don't just <span class="gradient-text">sell</span> homes.
          </h2>
        </div>

        <!-- Gold line -->
        <div
          class="h-[2px] w-20 md:w-28 bg-realty-gold mt-8 md:mt-10 rounded-full transition-all duration-1000 delay-300"
          :class="loaded ? 'opacity-100 scale-x-100 origin-left' : 'opacity-0 scale-x-0 origin-left'"
        />
      </div>

      <!-- ═══════════════ SPLIT: PHOTO LEFT + CONTENT RIGHT ═══════════════ -->
      <div class="flex flex-col lg:flex-row gap-8 lg:gap-0 pb-20 md:pb-28 lg:pb-36">

        <!-- ─── LEFT: PHOTO ─── -->
        <div
          class="relative w-full lg:w-[42%] shrink-0 transition-all duration-[1200ms] delay-200"
          :class="loaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'"
        >
          <div class="relative">
            <NuxtImg
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=774&auto=format&fit=crop"
              alt="Jordan Halstead"
              class="w-full h-[460px] sm:h-[540px] md:h-[580px] lg:h-[700px] object-cover object-top"
              loading="lazy"
            />

            <!-- Name overlay at bottom of photo -->
            <div class="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-realty-dark/50 to-transparent">
              <p class="font-display italic text-white/70 text-xl md:text-2xl">jordan halstead</p>
              <p class="text-white/30 text-[9px] tracking-[0.2em] uppercase mt-1">Luxury Real Estate Advisor</p>
            </div>
          </div>

          <!-- Credentials — inline beneath photo -->
          <div
            class="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6 transition-all duration-1000 delay-[700ms]"
            :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
          >
            <span
              v-for="(cred, i) in credentials"
              :key="cred.label"
              class="flex items-center gap-5"
            >
              <span class="text-realty-dark/35 text-[10px] tracking-[.12em] uppercase">{{ cred.label }}</span>
              <span v-if="i < credentials.length - 1" class="text-realty-dark/10">·</span>
            </span>
          </div>
        </div>

        <!-- ─── RIGHT: CONTENT ─── -->
        <div class="w-full lg:flex-1 lg:pl-12 xl:pl-18 flex flex-col justify-center">

          <!-- Second headline (original style) -->
          <div
            class="mb-10 md:mb-14 transition-all duration-1000 delay-300"
            :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
          >
            <h2 class="neg font-display text-realty-dark leading-[1.05] sm:whitespace-nowrap">
              <span class="font-extrabold text-[2.2rem] sm:text-[3rem] md:text-[3.8rem] lg:text-[3.4rem] xl:text-[4.2rem]">
                I build
              </span>
              <span class="font-extrabold text-[2.6rem] sm:text-[3.4rem] md:text-[4.2rem] lg:text-[3.8rem] xl:text-[4.6rem] gradient-text">
                legacies.
              </span>
            </h2>
          </div>

          <!-- Statement line -->
          <p
            class="font-display text-realty-dark/45 text-[0.8rem] sm:text-[0.88rem] uppercase tracking-[.14em] leading-[1.7] mb-8
                   transition-all duration-1000 delay-[400ms]"
            :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
          >
            A Distinguished Leader &amp; Trusted Advisor<br class="hidden sm:block">
            in <span class="text-realty-gold">Houston&rsquo;s Luxury Real Estate Market</span>
          </p>

          <!-- Body paragraphs -->
          <div
            class="space-y-5 mb-10 transition-all duration-1000 delay-500"
            :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
          >
            <p class="text-realty-dark/55 text-[15px] md:text-[16px] leading-[1.85] max-w-[520px]">
              For over a decade, I've guided Houston's most discerning families through the city's most competitive luxury market. My approach is simple — treat every transaction as if it were my own.
            </p>
            <p class="text-realty-dark/35 text-[14.5px] md:text-[15px] leading-[1.85] max-w-[520px]">
              With $200M+ in career sales and a client satisfaction rate that speaks for itself, I've built a reputation on trust, strategy, and results. Every client becomes family — and every home becomes a story worth telling.
            </p>
          </div>

          <!-- Pull quote -->
          <div
            class="relative pl-6 border-l-2 border-realty-gold/30 mb-12
                   transition-all duration-1000 delay-[600ms]"
            :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
          >
            <p class="font-display italic text-realty-dark/60 text-xl md:text-[1.35rem] leading-[1.55] max-w-[420px]">
              &ldquo;The right home isn't just a place — it's the start of your family's next chapter.&rdquo;
            </p>
          </div>

          <!-- Stats row -->
          <div
            class="grid grid-cols-3 gap-0 mb-12 transition-all duration-1000 delay-[700ms]"
            :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
          >
            <div class="pr-6 md:pr-8">
              <span class="neg font-display font-bold text-realty-dark text-[2rem] md:text-[2.6rem] leading-none">
                $200M<span class="text-realty-gold">+</span>
              </span>
              <p class="text-realty-dark/25 text-[9px] md:text-[10px] font-display tracking-[0.2em] uppercase mt-2.5">Career Sales</p>
            </div>
            <div class="border-l border-realty-dark/[0.06] pl-6 md:pl-8 pr-6 md:pr-8">
              <span class="neg font-display font-bold text-realty-dark text-[2rem] md:text-[2.6rem] leading-none">
                150<span class="text-realty-gold">+</span>
              </span>
              <p class="text-realty-dark/25 text-[9px] md:text-[10px] font-display tracking-[0.2em] uppercase mt-2.5">Families</p>
            </div>
            <div class="border-l border-realty-dark/[0.06] pl-6 md:pl-8">
              <span class="neg font-display font-bold text-realty-dark text-[2rem] md:text-[2.6rem] leading-none">
                98<span class="text-realty-gold">%</span>
              </span>
              <p class="text-realty-dark/25 text-[9px] md:text-[10px] font-display tracking-[0.2em] uppercase mt-2.5">Satisfaction</p>
            </div>
          </div>

          <!-- CTAs -->
          <div
            class="flex flex-col sm:flex-row items-start sm:items-center gap-4
                   transition-all duration-1000 delay-[800ms]"
            :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
          >
            <NuxtLink
              to="/about"
              class="about-btn inline-flex items-center justify-center
                     bg-realty-dark text-realty-cream text-[10px] sm:text-[11px] font-semibold tracking-[.25em] uppercase
                     px-10 sm:px-12 py-[16px] sm:py-[18px] min-w-[200px]"
            >
              My Full Story
            </NuxtLink>
            <NuxtLink
              to="/contact"
              class="inline-flex items-center gap-2
                     text-realty-dark/30 text-[10px] sm:text-[11px] font-semibold tracking-[.2em] uppercase
                     hover:text-realty-dark transition-colors duration-300"
            >
              Book a Consultation
              <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- ═══════════════ TWO PHOTOS ROW ═══════════════ -->
      <div
        class="grid grid-cols-2 gap-4 md:gap-6 pb-20 md:pb-28 lg:pb-36
               transition-all duration-1000 delay-[900ms]"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'"
      >
        <div class="relative overflow-hidden aspect-[2/3]">
          <NuxtImg
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80"
            alt="Jordan at work"
            class="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-[1.5s] ease-out"
            loading="lazy"
          />
        </div>
        <div class="relative overflow-hidden aspect-[2/3]">
          <NuxtImg
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80"
            alt="Jordan portrait"
            class="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-[1.5s] ease-out"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-btn {
  transition: background 0.35s ease, transform 0.2s ease, box-shadow 0.35s ease;
}
.about-btn:hover {
  background: #333;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px -6px rgba(0, 0, 0, 0.3);
}
.about-btn:active {
  transform: translateY(0);
}
</style>