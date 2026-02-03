<script setup lang="ts">
const loaded = ref(false)

onMounted(async () => {
  await document.fonts.ready
  setTimeout(() => { loaded.value = true }, 50)
})
</script>

<template>
  <section class="relative w-full min-h-[70vh] max-h-[1000px] bg-realty-cream overflow-hidden pt-48">

    <!-- FEATURED — above image, behind vignette -->
    <h1
      class="absolute z-[3] left-6 md:left-10 lg:left-14 top-[18%] md:top-[22%]
             listings-hero-title font-display font-extrabold text-realty-dark/[0.06] leading-[.82] tracking-[-0.04em]
             select-none pointer-events-none
             transition-all duration-1000 delay-100"
      :class="loaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'"
    >
     FEATURED<sup class="text-[.12em] font-sans font-light align-super ml-2 opacity-35">©</sup>
    </h1>

    <!-- LISTINGS — in front of image (z-5) -->
    <h1
      class="absolute z-[5] right-6 md:right-10 lg:right-14 bottom-[10%] md:bottom-[12%]
             listings-hero-title font-display font-extrabold leading-[.82] tracking-[-0.04em]
             select-none pointer-events-none text-right
             transition-all duration-1000 delay-200 gradient-text"
      :class="loaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'"
    >
      LISTINGS
    </h1>

    <!-- Background image (z-2) -->
    <div
      class="absolute inset-0 z-[2] transition-all duration-[1500ms] ease-out"
      :class="loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'"
    >
      <NuxtImg
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
        alt="Luxury property"
        class="w-full h-full object-cover"
        loading="eager"
      />
    </div>

    <!-- Vignette (z-3) -->
    <div class="listings-vignette absolute inset-0 z-[3]" />

    <!-- UI overlays (z-4) -->
    <div class="absolute inset-0 z-[4] px-6 md:px-10 lg:px-14 pointer-events-none">

      <!-- Tagline card -->
      <div
        class="absolute bottom-[18%] md:bottom-[22%] left-6 md:left-10 lg:left-14
               transition-all duration-1000 delay-[600ms]"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'"
      >
        <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-5 md:p-6 border border-realty-dark/[0.06] shadow-warm-md">
          <p class="text-realty-dark/30 text-[10px] tracking-[.25em] mb-2">/ TRACK RECORD</p>
          <h2 class="neg font-display font-bold text-realty-dark text-[.95rem] sm:text-[1.1rem] md:text-[1.35rem] leading-[1.3] uppercase max-w-[320px] mb-4">
            Proven Results in<br>Luxury Real Estate
          </h2>
          <NuxtLink
            to="/contact"
            class="listings-pill pointer-events-auto inline-flex items-center gap-2.5 text-realty-dark text-[10px]
                   font-semibold tracking-[.2em] uppercase px-7 py-3 rounded-full border border-realty-dark/20"
          >
            Get in Touch <span class="text-sm leading-none opacity-50">+</span>
          </NuxtLink>
        </div>
      </div>

      <!-- Star deco -->
      <div
        class="absolute top-[12%] md:top-[14%] right-6 md:right-10 lg:right-14
               hidden sm:flex items-start gap-2 transition-opacity duration-700 delay-[1000ms]"
        :class="loaded ? 'opacity-100' : 'opacity-0'"
      >
        <svg class="w-5 h-5 text-realty-gold/50 listings-star shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L13.8 8.2L20.5 3.5L15.8 10.2L24 12L15.8 13.8L20.5 20.5L13.8 15.8L12 24L10.2 15.8L3.5 20.5L8.2 13.8L0 12L8.2 10.2L3.5 3.5L10.2 8.2Z" />
        </svg>
        <p class="text-realty-dark/30 text-[8px] tracking-[.14em] uppercase leading-[1.7] text-right max-w-[68px]">
          9 Active Properties
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.listings-hero-title {
  font-size: clamp(4.5rem, 10vw, 12rem);
}

.listings-vignette {
  background:
    linear-gradient(180deg,
      rgba(253, 251, 247, 0.4)   0%,
      rgba(253, 251, 247, 0.0)   30%,
      rgba(253, 251, 247, 0.0)   40%,
      rgba(253, 251, 247, 0.3)   55%,
      rgba(253, 251, 247, 0.7)   68%,
      rgba(253, 251, 247, 0.95)  80%,
      rgba(253, 251, 247, 1)     100%);
}

.listings-pill {
  transition: background 0.3s, color 0.3s, transform 0.2s;
}
.listings-pill:hover {
  background: #2C2825;
  color: #FDFBF7;
  transform: translateY(-1px);
}

.listings-star {
  animation: listings-star-rotate 25s linear infinite;
}
@keyframes listings-star-rotate {
  to { transform: rotate(360deg); }
}
</style>
