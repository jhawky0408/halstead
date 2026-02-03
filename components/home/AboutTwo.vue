<script setup lang="ts">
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

    <!-- ═══════════════ SPLIT: CONTENT LEFT + PHOTO RIGHT ═══════════════ -->
    <div class="flex flex-col-reverse lg:flex-row">

      <!-- ─── LEFT: CONTENT ─── -->
      <div class="w-full lg:w-[55%] px-8 md:px-14 lg:pl-20 lg:pr-14 xl:pl-28 xl:pr-20 py-10 md:py-14 lg:py-16 flex flex-col justify-center">

        <!-- Eyebrow -->
        <div
          class="flex items-center gap-3 mb-10 md:mb-14 transition-all duration-1000 delay-200"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
        >
          <div class="w-2 h-2 rounded-full bg-realty-gold" />
          <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
            About Jordan Halstead
          </p>
        </div>

        <!-- Bold statement heading -->
        <div
          class="mb-10 md:mb-14 transition-all duration-1000 delay-300"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
        >
          <h3 class="neg font-display text-realty-dark leading-[1.05] sm:whitespace-nowrap">
            <span class="font-extrabold about-statement">
              I build
            </span>
            <span class="font-extrabold about-statement-lg gradient-text">
              legacies.
            </span>
          </h3>
        </div>

        <!-- Body paragraphs -->
        <div
          class="space-y-5 mb-12 transition-all duration-1000 delay-500"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
        >
          <p class="text-realty-dark/55 text-[15px] md:text-[16px] leading-[1.85] max-w-[520px]">
            For over a decade, I've guided Houston&rsquo;s most discerning families
            through the city&rsquo;s most competitive luxury market. My approach is
            simple&thinsp;&mdash;&thinsp;treat every transaction as if it were my own.
          </p>
          <p class="text-realty-dark/35 text-[14.5px] md:text-[15px] leading-[1.85] max-w-[520px]">
            With $200M+ in career sales and a client satisfaction rate that speaks for
            itself, I've built a reputation on trust, strategy, and results. Every
            client becomes family&thinsp;&mdash;&thinsp;and every home becomes a story worth telling.
          </p>
        </div>

        <!-- Pull quote -->
        <div
          class="relative mb-14 transition-all duration-1000 delay-[600ms]"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
        >
          <div class="bg-white rounded-2xl p-7 md:p-9 shadow-card border border-realty-dark/[0.04] relative overflow-hidden max-w-[480px]">
            <span class="absolute -top-3 -left-1 font-display text-[7rem] leading-none text-realty-dark/[0.04] select-none pointer-events-none">&ldquo;</span>
            <p class="font-display italic text-realty-dark/70 text-xl md:text-[1.4rem] leading-[1.55] max-w-[440px] relative z-10">
              The right home isn't just a place — it's the start of your family's next chapter.
            </p>
            <div class="flex items-center gap-3 mt-5 relative z-10">
              <div class="w-8 h-8 rounded-full overflow-hidden">
                <NuxtImg
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&q=80"
                  alt=""
                  class="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div>
                <p class="text-realty-dark/60 text-[11px] font-display font-semibold">Jordan Halstead</p>
                <p class="text-realty-dark/25 text-[9px] tracking-wide">Luxury Real Estate Advisor</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Credential pills -->
        <div
          class="flex flex-wrap gap-2 mb-14
                 transition-all duration-1000 delay-[700ms]"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
        >
          <div
            v-for="cred in ['CLHMS', 'Top 1%', '5-Star · 8 Years', 'DRE #01234567']"
            :key="cred"
            class="group bg-realty-dark/[0.03] border border-realty-dark/[0.05] rounded-full px-4 py-2 hover:bg-realty-dark hover:border-realty-dark transition-all duration-300 cursor-default"
          >
            <span class="text-realty-dark/60 text-[10px] font-display font-semibold tracking-[0.1em] uppercase group-hover:text-realty-gold-light transition-colors">
              {{ cred }}
            </span>
          </div>
        </div>

        <!-- CTAs -->
        <div
          class="flex flex-wrap items-center gap-4
                 transition-all duration-1000 delay-[800ms]"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
        >
          <NuxtLink
            to="/about"
            class="group inline-flex items-center gap-3 bg-realty-dark text-realty-cream text-[11px] font-display font-semibold tracking-[0.15em] uppercase px-8 py-4 rounded-full hover:bg-realty-gold transition-colors duration-300"
          >
            My Full Story
            <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </NuxtLink>
          <NuxtLink
            to="/contact"
            class="group inline-flex items-center gap-2 text-realty-dark/35 text-[11px] font-display tracking-[0.15em] uppercase hover:text-realty-dark transition-colors duration-300 px-2"
          >
            Book a Consultation
            <svg class="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </NuxtLink>
        </div>
      </div>

      <!-- ─── RIGHT: PHOTO ─── -->
      <div
        class="relative w-full lg:w-[45%] min-h-[60vh] lg:min-h-[90vh]
               transition-all duration-[1200ms] delay-200"
        :class="loaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'"
      >
        <NuxtImg
          src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=774&auto=format&fit=crop"
          alt="Jordan Halstead"
          class="absolute inset-0 w-full h-full object-cover object-top"
          loading="lazy"
        />

        <!-- Name watermark bottom -->
        <div class="absolute bottom-8 right-8 md:bottom-12 md:right-10 z-10 pointer-events-none">
          <p class="font-display italic text-white/50 text-[1.2rem] sm:text-[1.4rem] tracking-wide">jordan halstead</p>
        </div>

        <!-- Subtle left-edge fade on desktop -->
        <div class="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-realty-cream to-transparent" />
      </div>
    </div>

  </section>
</template>

<style scoped>
.about-statement {
  font-size: clamp(2.2rem, 5vw, 4.2rem);
}

.about-statement-lg {
  font-size: clamp(2.6rem, 5.5vw, 4.6rem);
}
</style>