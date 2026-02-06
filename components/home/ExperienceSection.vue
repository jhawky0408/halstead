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
    { threshold: 0.15 }
  )
  const el = document.querySelector('.experience-section')
  if (el) observer.observe(el)
})
</script>

<template>
  <section class="experience-section relative overflow-hidden bg-[#0e0d0c]">

    <!-- ═══════════════ BACKGROUND IMAGE ═══════════════ -->
    <div class="absolute inset-0">
      <NuxtImg
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
        alt=""
        class="w-full h-full object-cover opacity-30"
        loading="lazy"
      />
      <!-- Color overlays for depth -->
      <div class="absolute inset-0 bg-gradient-to-b from-[#0e0d0c] via-[#0e0d0c]/60 to-[#0e0d0c]" />
      <div class="absolute inset-0 bg-gradient-to-r from-[#0e0d0c]/80 via-transparent to-[#0e0d0c]/80" />
    </div>

    <!-- ═══════════════ DECORATIVE ELEMENTS ═══════════════ -->

    <!-- ═══════════════ MAIN CONTENT ═══════════════ -->
    <div class="relative z-10 max-w-5xl mx-auto px-6 md:px-10 lg:px-16 pt-20 md:pt-28 lg:pt-36 pb-20 md:pb-28 lg:pb-32">

      <!-- Eyebrow -->
      <div
        class="flex items-center justify-center gap-3 mb-10 md:mb-14 transition-all duration-1000 delay-200"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
      >
        <div class="w-2 h-2 rounded-full bg-[#b8945a]" />
        <p class="text-white/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
          Your Journey Starts Here
        </p>
      </div>

      <!-- ─── HEADLINE ─── -->
      <div
        class="text-center mb-8 md:mb-10 transition-all duration-1000 delay-[350ms]"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'"
      >
        <h2 class="neg font-display font-extrabold text-white leading-[1.05] exp-headline">
          Join Halstead&rsquo;s <span class="exp-gold-text">real estate</span> experience.
        </h2>
      </div>

      <!-- Gold line -->
      <div
        class="flex justify-center mb-10 md:mb-12 transition-all duration-1000 delay-500"
        :class="loaded ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'"
      >
        <div class="h-[2px] w-20 md:w-28 rounded-full exp-gold-line" />
      </div>

      <!-- ─── BODY TEXT ─── -->
      <p
        class="text-white/45 text-[0.95rem] md:text-[1.05rem] leading-[1.9] text-center max-w-[620px] mx-auto mb-14 md:mb-16 font-light
               transition-all duration-1000 delay-[600ms]"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
      >
        Unlock the doors to Houston&rsquo;s finest luxury properties with over a decade
        of expertise guiding you. Whether you&rsquo;re buying or selling, my proven marketing
        strategy and unparalleled market insight ensure a <span class="text-[#b8945a] italic">seamless
        and rewarding</span> experience.
      </p>

      <!-- ─── FLOATING STATS ─── -->
      <div
        class="grid grid-cols-3 gap-4 md:gap-6 max-w-lg mx-auto mb-14 md:mb-16
               transition-all duration-1000 delay-[700ms]"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
      >
        <div class="exp-glass-card rounded-lg py-5 px-3 text-center">
          <span class="font-display font-normal text-white text-2xl md:text-3xl leading-none">10+</span>
          <p class="text-white/25 text-[7.5px] md:text-[8px] tracking-[.2em] uppercase mt-2">Years</p>
        </div>
        <div class="exp-glass-card rounded-lg py-5 px-3 text-center">
          <span class="font-display font-normal text-white text-2xl md:text-3xl leading-none">$200M</span>
          <p class="text-white/25 text-[7.5px] md:text-[8px] tracking-[.2em] uppercase mt-2">In Sales</p>
        </div>
        <div class="exp-glass-card rounded-lg py-5 px-3 text-center">
          <span class="font-display font-normal text-white text-2xl md:text-3xl leading-none">150+</span>
          <p class="text-white/25 text-[7.5px] md:text-[8px] tracking-[.2em] uppercase mt-2">Clients</p>
        </div>
      </div>

      <!-- ─── DUAL CTA BUTTONS ─── -->
      <div
        class="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5
               transition-all duration-1000 delay-[850ms]"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
      >
        <NuxtLink
          to="/buyers"
          class="exp-btn-dark inline-flex items-center justify-center
                 bg-white text-[#1a1a1a] text-[10px] sm:text-[11px] font-semibold tracking-[.22em] uppercase
                 px-6 sm:px-10 py-[16px] sm:py-[18px] w-full sm:w-auto sm:min-w-[300px]"
        >
          Schedule a Buyer&rsquo;s Consultation
        </NuxtLink>
        <NuxtLink
          to="/sellers"
          class="exp-btn-gold inline-flex items-center justify-center
                 text-white text-[10px] sm:text-[11px] font-semibold tracking-[.22em] uppercase
                 px-6 sm:px-10 py-[16px] sm:py-[18px] w-full sm:w-auto sm:min-w-[300px]"
        >
          Schedule a Listing Consultation
        </NuxtLink>
      </div>

      <!-- ─── BOTTOM DECORATIVE ─── -->
      <div
        class="flex items-center justify-center gap-5 mt-16 md:mt-20
               transition-all duration-1000 delay-[1000ms]"
        :class="loaded ? 'opacity-100' : 'opacity-0'"
      >
        <div class="w-6 h-px bg-white/[0.06]" />
        <svg class="w-3.5 h-3.5 text-[#b8945a]/20 exp-star-spin" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L13.8 8.2L20.5 3.5L15.8 10.2L24 12L15.8 13.8L20.5 20.5L13.8 15.8L12 24L10.2 15.8L3.5 20.5L8.2 13.8L0 12L8.2 10.2L3.5 3.5L10.2 8.2Z" />
        </svg>
        <div class="w-6 h-px bg-white/[0.06]" />
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ── HEADLINE ── */
.exp-headline {
  font-size: clamp(2.4rem, 6vw, 5rem);
}

/* ── GOLD TEXT — warm gradient ── */
.exp-gold-text {
  background: linear-gradient(135deg, #c9a45c 0%, #e2c278 40%, #b8945a 70%, #d4ac6a 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* ── GOLD LINE ── */
.exp-gold-line {
  background: #b8945a;
}

/* ── GLASS CARDS ── */
.exp-glass-card {
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.06);
  transition: border-color 0.4s ease, background 0.4s ease;
}
.exp-glass-card:hover {
  border-color: rgba(184, 148, 90, 0.15);
  background: rgba(255, 255, 255, 0.06);
}

/* ── WHITE BUTTON ── */
.exp-btn-dark {
  transition: background 0.35s ease, color 0.35s ease, transform 0.2s ease, box-shadow 0.35s ease;
}
.exp-btn-dark:hover {
  background: #f5f5f5;
  transform: translateY(-2px);
  box-shadow: 0 12px 40px -8px rgba(255, 255, 255, 0.15);
}
.exp-btn-dark:active {
  transform: translateY(0);
}

/* ── GOLD BUTTON ── */
.exp-btn-gold {
  background: linear-gradient(135deg, #b8945a 0%, #c9a45c 50%, #a6834e 100%);
  transition: transform 0.2s ease, box-shadow 0.35s ease, filter 0.35s ease;
}
.exp-btn-gold:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 40px -8px rgba(184, 148, 90, 0.35);
  filter: brightness(1.1);
}
.exp-btn-gold:active {
  transform: translateY(0);
}

/* ── STAR ── */
.exp-star-spin {
  animation: exp-rotate 30s linear infinite;
}
@keyframes exp-rotate {
  to { transform: rotate(360deg); }
}
</style>