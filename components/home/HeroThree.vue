<script setup lang="ts">
const loaded = ref(false)

onMounted(async () => {
  await document.fonts.ready
  setTimeout(() => { loaded.value = true }, 80)
})
</script>

<template>
  <section class="relative w-full min-h-screen bg-white overflow-hidden">

    <!-- ═══════════════ LAYOUT: SPLIT ═══════════════ -->
    <div class="flex flex-col lg:flex-row min-h-screen">

      <!-- ─── LEFT: PORTRAIT PHOTO ─── -->
      <div
        class="relative w-full lg:w-[52%] min-h-[60vh] lg:min-h-screen
               transition-all duration-[1400ms] ease-out"
        :class="loaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'"
      >
        <NuxtImg
          src="/images/agent-hero.png"
          alt="Halstead Realty"
          class="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />

        <!-- Subtle right-edge fade on desktop -->
        <div class="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />

      </div>

      <!-- ─── RIGHT: CONTENT ─── -->
      <div class="relative w-full lg:w-[48%] flex flex-col justify-between px-8 md:px-12 lg:px-16 xl:px-20 py-8 lg:py-10">

        <!-- Center content — vertically centered -->
        <div class="flex-1 flex flex-col items-center justify-center py-12 lg:py-0">

          <!-- Logo Icon -->
          <div
            class="mb-6 transition-all duration-1000 delay-[500ms]"
            :class="loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'"
          >
            <img
              src="/images/logo-icon.png"
              alt="Halstead Realty"
              class="hero-monogram h-auto"
            />
          </div>

          <!-- Brand name -->
          <h1
            class="font-display text-[1.5rem] sm:text-[1.7rem] md:text-[1.9rem] font-normal tracking-[.22em] uppercase text-[#1a1a1a] text-center mb-8
                   transition-all duration-1000 delay-[650ms]"
            :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
          >
            Halstead Realty
          </h1>

          <!-- Description -->
          <p
            class="text-[#444] text-[0.92rem] sm:text-[1rem] leading-[1.75] text-center max-w-[400px] mb-10 font-light
                   transition-all duration-1000 delay-[800ms]"
            :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
          >
            offers an <span class="text-[#b8945a] italic">enriching and insightful</span>
            perspective on Houston luxury real estate, guiding you through
            every step of your property journey.
          </p>

          <!-- CTA Button -->
          <div
            class="transition-all duration-1000 delay-[950ms]"
            :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
          >
            <NuxtLink
              to="/contact"
              class="hero-cta-btn inline-flex items-center justify-center
                     bg-[#1a1a1a] text-white text-[11px] font-semibold tracking-[.25em] uppercase
                     px-10 sm:px-12 py-[16px] sm:py-[18px] w-full sm:w-auto sm:min-w-[260px]"
            >
              Book Halstead R.
            </NuxtLink>
          </div>
        </div>

        <!-- Bottom nav links -->
        <div
          class="flex items-center justify-center gap-8 pb-2
                 transition-all duration-1000 delay-[1100ms]"
          :class="loaded ? 'opacity-100' : 'opacity-0'"
        >
          <NuxtLink to="/" class="hero-nav-link">Home</NuxtLink>
          <NuxtLink to="/about" class="hero-nav-link">About</NuxtLink>
          <NuxtLink to="/contact" class="hero-nav-link">Contact</NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ── LOGO ICON ── */
.hero-monogram {
  width: clamp(160px, 20vw, 260px);
}

/* ── CTA BUTTON ── */
.hero-cta-btn {
  transition: background 0.35s ease, transform 0.2s ease, box-shadow 0.35s ease;
}
.hero-cta-btn:hover {
  background: #333;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px -6px rgba(0, 0, 0, 0.3);
}
.hero-cta-btn:active {
  transform: translateY(0);
}

/* ── NAV LINKS ── */
.hero-nav-link {
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(26, 26, 26, 0.4);
  transition: color 0.3s ease;
}
.hero-nav-link:hover {
  color: rgba(26, 26, 26, 0.9);
}
</style>