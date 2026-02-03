<script setup lang="ts">
const loaded = ref(false)

onMounted(() => {
  setTimeout(() => {
    loaded.value = true
  }, 100)
})
</script>

<template>
  <section class="bg-realty-cream overflow-hidden">
    <!-- Top area: giant brand name + overlapping image -->
    <div class="relative pt-32 md:pt-40 lg:pt-48">
      <div class="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

        <!-- Scattered eyebrow text above image -->
        <div
          class="flex items-start justify-between mb-4 transition-all duration-700"
          :class="loaded ? 'opacity-100' : 'opacity-0'"
        >
          <p class="text-realty-dark/50 text-xs md:text-sm leading-tight">Dream big,<br/>Live simple.</p>
          <p class="text-realty-dark/50 text-xs md:text-sm text-center hidden md:block">Masterpiece<br/>of Real Estate</p>
          <p class="text-realty-dark/50 text-xs md:text-sm text-right hidden md:block">Space to Recharge<br/>life's batteries.</p>
        </div>

        <!-- Giant brand name — sits IN FRONT of the image -->
        <div class="relative z-20">
          <h1
            class="font-display text-[5rem] sm:text-[7rem] md:text-[10rem] lg:text-[13rem] xl:text-[16rem] font-bold text-realty-dark leading-[0.85] tracking-tighter transition-all duration-1000 select-none mt-6 sm:mt-12 md:mt-16 lg:mt-16"
            :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
          >
            Mitchell<span class="text-realty-gold">.</span>
          </h1>
        </div>
      </div>
    </div>

    <!-- Hero image — full width, overlaps brand name -->
    <div
      class="relative -mt-20 sm:-mt-36 md:-mt-40 lg:-mt-56 xl:-mt-64 z-10 overflow-hidden h-[300px] sm:h-[380px] md:h-[480px] lg:h-[560px] transition-all duration-700 delay-200"
      :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
    >
      <!-- ESTATES — overlapping the image bottom-right -->
      <h1
        class="absolute z-20 right-6 md:right-10 lg:right-14 bottom-4 md:bottom-6 lg:bottom-8
               font-display font-extrabold text-white leading-[.82] tracking-[-0.04em]
               select-none pointer-events-none hero-estates-title
               transition-all duration-1000 delay-300"
        :class="loaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'"
      >
        ESTATES
      </h1>
      <NuxtImg
        src="https://s3.us-central-1.wasabisys.com/house-jet/assets/JHawkins/bg5.png"
        alt="Luxury modern home with warm interior lighting"
        class="w-full h-full object-cover"
        loading="eager"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />

      <!-- Overlay content -->
      <div
        class="absolute inset-0 flex flex-col justify-between p-6 md:p-10 lg:p-14 transition-all duration-700 delay-500"
        :class="loaded ? 'opacity-100' : 'opacity-0'"
      >
        <!-- Top-right: small decorative tagline -->
        <div class="flex justify-end">
          <p class="text-white/50 text-[10px] md:text-[11px] tracking-[0.15em] uppercase text-right leading-relaxed hidden md:block">
            West Texas's<br/>Premier Luxury Agent
          </p>
        </div>

        <!-- Middle-left: bold tagline + CTA with backdrop -->
        <div class="bg-black/20 backdrop-blur-sm rounded-2xl p-5 md:p-7 max-w-sm md:max-w-md border border-white/10 mt-20">
          <p class="text-white/40 text-[10px] tracking-[0.2em] uppercase mb-3">/&nbsp;01</p>
          <h3 class="neg font-display text-white font-bold text-xl sm:text-2xl md:text-3xl leading-[1.1] mb-5">
            Where Elegance<br/>Meets Modern Living
          </h3>
          <NuxtLink
            to="/about"
            class="inline-flex items-center gap-2 text-white text-[11px] md:text-xs font-medium tracking-wider uppercase px-5 py-2.5 rounded-full border border-white/30 hover:bg-white hover:text-realty-dark transition-all w-fit bg-white/10"
          >
            About Sarah
            <span class="text-sm">+</span>
          </NuxtLink>
        </div>

        <!-- Bottom row: description left + stat card right -->
        <div class="flex items-end justify-between gap-4">
          <!-- Bottom-left: small description -->
          <div class="hidden sm:block max-w-[200px]">
            <p class="text-white/40 text-[10px] tracking-[0.1em] uppercase leading-relaxed">
              Private Homes<br/>
              Surrounded by Nature<br/>
              Minutes from<br/>
              The City Center
            </p>
          </div>

          <!-- Bottom-right: floating stat card -->
          <div class="bg-white/95 backdrop-blur-md rounded-2xl p-4 md:p-5 shadow-xl min-w-[160px] md:min-w-[200px]">
            <div class="flex items-center gap-3 mb-2.5">
              <!-- Overlapping avatar circles -->
              <div class="flex -space-x-2.5">
                <div class="w-7 h-7 md:w-8 md:h-8 rounded-full bg-realty-gold/20 border-2 border-white overflow-hidden">
                  <NuxtImg src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&q=80" alt="" class="w-full h-full object-cover" loading="lazy" />
                </div>
                <div class="w-7 h-7 md:w-8 md:h-8 rounded-full bg-realty-gold/20 border-2 border-white overflow-hidden">
                  <NuxtImg src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&q=80" alt="" class="w-full h-full object-cover" loading="lazy" />
                </div>
                <div class="w-7 h-7 md:w-8 md:h-8 rounded-full bg-realty-gold/20 border-2 border-white overflow-hidden">
                  <NuxtImg src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&q=80" alt="" class="w-full h-full object-cover" loading="lazy" />
                </div>
              </div>
              <span class="text-realty-dark font-display font-bold text-2xl md:text-3xl leading-none">+200</span>
            </div>
            <p class="text-realty-dark/50 text-[10px] md:text-[11px] leading-snug">
              clients have left positive<br/>reviews about our work
            </p>
          </div>
        </div>
      </div>
    </div>

  </section>
</template>

<style scoped>
.hero-estates-title {
  font-size: clamp(3.5rem, 10vw, 12rem);
  text-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
}
</style>
