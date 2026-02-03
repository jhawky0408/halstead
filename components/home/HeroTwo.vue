<script setup lang="ts">
const loaded = ref(false)

onMounted(async () => {
  await document.fonts.ready
  setTimeout(() => { loaded.value = true }, 50)
})
</script>

<template>
  <section class="relative w-full min-h-[120vh] max-h-[1500px] bg-realty-cream overflow-hidden pt-48 -mb-px">

    <!-- HALSTEAD — behind image -->
    <h1
      class="absolute z-[1] left-6 md:left-10 lg:left-14 top-[18%] md:top-[22%]
             hero-title font-display font-extrabold text-realty-dark/[0.06] leading-[.82] tracking-[-0.04em]
             select-none pointer-events-none
             transition-all duration-1000 delay-100"
      :class="loaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'"
    >
      HALSTEAD<sup class="text-[.12em] font-sans font-light align-super ml-2 opacity-35">&copy;</sup>
    </h1>

    <!-- REALTY — in front of image -->
    <h1
      class="absolute z-[5] right-6 md:right-10 lg:right-14 bottom-[8%] md:bottom-[10%]
             hero-title font-display font-extrabold leading-[.82] tracking-[-0.04em]
             select-none pointer-events-none text-right
             transition-all duration-1000 delay-200 gradient-text"
      :class="loaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'"
    >
      REALTY
    </h1>

    <!-- Property image -->
    <div
      class="absolute inset-0 z-[2] transition-all duration-[1500ms] ease-out"
      :class="loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'"
    >
      <NuxtImg
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
        alt="Luxury property"
        class="w-full h-full object-cover"
        loading="eager"
      />
    </div>

    <!-- Vignette — bottom fades to solid cream -->
    <div class="hero-vignette absolute inset-0 z-[3]" />

    <!-- UI elements -->
    <div class="absolute inset-0 z-[4] px-6 md:px-10 lg:px-14 pointer-events-none">

      <!-- Tagline card -->
      <div
        class="absolute bottom-[22%] md:bottom-[26%] left-6 md:left-10 lg:left-14
               transition-all duration-1000 delay-[600ms]"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'"
      >
        <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-5 md:p-6 border border-realty-dark/[0.06] shadow-warm-lg">
          <p class="text-realty-dark/30 text-[10px] tracking-[.25em] mb-2">/05</p>
          <h2 class="neg font-display font-bold text-realty-dark text-[.95rem] sm:text-[1.1rem] md:text-[1.35rem] leading-[1.3] uppercase max-w-[320px] mb-4">
            Houston's Trusted <br>Real Estate Advisor
          </h2>
          <NuxtLink
            to="/about"
            class="pill-hover pointer-events-auto inline-flex items-center gap-2.5 text-realty-dark text-[10px]
                   font-semibold tracking-[.2em] uppercase px-7 py-3 rounded-full border border-realty-dark/20"
          >
            About Me <span class="text-sm leading-none opacity-50">+</span>
          </NuxtLink>
        </div>
      </div>

      <!-- Star deco -->
      <div
        class="absolute top-[12%] md:top-[14%] right-6 md:right-10 lg:right-14
               hidden sm:flex items-start gap-2 transition-opacity duration-700 delay-[1000ms]"
        :class="loaded ? 'opacity-100' : 'opacity-0'"
      >
        <svg class="w-5 h-5 text-realty-dark/30 star-icon shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L13.8 8.2L20.5 3.5L15.8 10.2L24 12L15.8 13.8L20.5 20.5L13.8 15.8L12 24L10.2 15.8L3.5 20.5L8.2 13.8L0 12L8.2 10.2L3.5 3.5L10.2 8.2Z" />
        </svg>
        <p class="text-realty-dark/25 text-[8px] tracking-[.14em] uppercase leading-[1.7] text-right max-w-[68px]">
          Your trusted real estate advisor in Houston
        </p>
      </div>

      <!-- Location text -->
      <div
        class="absolute bottom-[6%] md:bottom-[17%] left-6 md:left-10 lg:left-14
               transition-opacity duration-700 delay-[1200ms] z-[4]"
        :class="loaded ? 'opacity-100' : 'opacity-0'"
      >
        <p class="text-realty-dark/[.15] text-[8px] sm:text-[8.5px] tracking-[.18em] uppercase leading-[1.9] max-w-[155px]">
          Your &middot; Dream &middot; Property &middot; Awaits
        </p>
      </div>

      <!-- Review card -->
      <div
        class="absolute bottom-[20%] md:bottom-[36%] right-6 md:right-10 lg:right-14
               hidden sm:block pointer-events-auto
               transition-all duration-1000 delay-[1000ms]"
        :class="loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'"
      >
        <div class="hero-glass-card rounded-2xl p-3 pr-4 flex items-center gap-3 shadow-warm-lg">
          <div class="shrink-0 w-[46px] h-[46px] rounded-lg overflow-hidden">
            <NuxtImg
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=120&q=80"
              alt=""
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div class="min-w-0">
            <span class="font-display font-bold text-realty-dark text-[1.4rem] leading-none">+150</span>
            <p class="text-realty-dark/40 text-[8.5px] leading-[1.45] mt-0.5 max-w-[115px]">
              clients have left positive reviews about my work
            </p>
          </div>
          <div class="shrink-0 w-7 h-7 rounded-full bg-realty-dark flex items-center justify-center ml-1">
            <svg class="w-[9px] h-[9px] text-white" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
.hero-title {
  font-size: clamp(5.5rem, 12vw, 15rem);
}

.hero-vignette {
  background:
    linear-gradient(180deg,
      rgba(253, 251, 247, 0.3)   0%,
      rgba(253, 251, 247, 0.0)   40%,
      rgba(253, 251, 247, 0.2)   55%,
      rgba(253, 251, 247, 0.5)   68%,
      rgba(253, 251, 247, 0.85)  80%,
      rgba(253, 251, 247, 0.95)  88%,
      rgb(253, 251, 247)         100%);
}

.hero-glass-card {
  background: rgba(255, 255, 255, 0.93);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  border: 1px solid rgba(44, 40, 37, 0.06);
}

.pill-hover {
  transition: background 0.3s, color 0.3s, transform 0.2s;
}
.pill-hover:hover {
  background: #2C2825;
  color: #FDFBF7;
  transform: translateY(-1px);
}

.star-icon {
  animation: star-rotate 25s linear infinite;
}
@keyframes star-rotate {
  to { transform: rotate(360deg); }
}
</style>
