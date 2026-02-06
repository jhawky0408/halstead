<script setup lang="ts">
const listings = [
  {
    name: 'River Oaks Estate',
    location: 'River Oaks',
    price: '$8.95M',
    img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
    daysOnMarket: 14,
  },
  {
    name: 'Memorial Modern',
    location: 'Memorial',
    price: '$4.25M',
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    daysOnMarket: 8,
  },
  {
    name: 'West U Colonial',
    location: 'West University',
    price: '$3.75M',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    daysOnMarket: 21,
  },
  {
    name: 'Heights Craftsman',
    location: 'The Heights',
    price: '$2.1M',
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    daysOnMarket: 11,
  },
  {
    name: 'Tanglewood Estate',
    location: 'Tanglewood',
    price: '$6.2M',
    img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    daysOnMarket: 6,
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
    { threshold: 0.1 }
  )
  const el = document.querySelector('.listings-section')
  if (el) observer.observe(el)
})
</script>

<template>
  <section class="listings-section relative bg-realty-surface overflow-hidden">

    <div class="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 pt-20 md:pt-28 lg:pt-32 pb-20 md:pb-28 lg:pb-32">

      <!-- ═══════════════ HEADING (original style) ═══════════════ -->
      <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
        <div
          class="transition-all duration-1000"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
        >
          <!-- Eyebrow -->
          <div class="flex items-center gap-3 mb-4">
            <div class="w-2 h-2 rounded-full bg-realty-gold" />
            <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
              Recent Sales
            </p>
          </div>

          <!-- Big headline -->
          <h2 class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2rem] sm:text-[2.6rem] md:text-[3.4rem] lg:text-[4rem] xl:text-[4.6rem]">
            Featured <span class="gradient-text">Properties</span>
          </h2>
          <p class="text-realty-dark/30 text-sm mt-3">
            Exclusive listings curated by me
          </p>
        </div>

        <NuxtLink
          to="/listings"
          class="listings-view-btn inline-flex items-center justify-center shrink-0
                 bg-realty-dark text-realty-cream text-[10px] font-semibold tracking-[.25em] uppercase
                 px-8 py-[14px] w-full md:w-auto
                 transition-all duration-1000"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
        >
          View All Properties
        </NuxtLink>
      </div>

      <!-- ═══════════════ LISTINGS GRID ═══════════════ -->

      <!-- Row 1: 2 large landscape -->
      <div class="grid md:grid-cols-2 gap-4 md:gap-5 mb-4 md:mb-5">
        <div
          v-for="(listing, i) in listings.slice(0, 2)"
          :key="listing.name"
          class="group relative overflow-hidden cursor-pointer"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
          :style="{ transition: `all 1s ease ${300 + i * 150}ms` }"
        >
          <div class="relative aspect-[4/3] overflow-hidden">
            <NuxtImg
              :src="listing.img"
              :alt="listing.name"
              class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-[1.5s] ease-out"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-realty-dark/60 via-transparent to-transparent" />

            <!-- Sold badge -->
            <div class="absolute top-5 left-5">
              <span class="bg-realty-gold text-white text-[9px] font-semibold tracking-[.25em] uppercase px-4 py-2 inline-block">
                Sold
              </span>
            </div>

            <!-- Days badge -->
            <div class="absolute top-5 right-5">
              <span class="bg-realty-dark/60 backdrop-blur-sm text-white/70 text-[9px] tracking-[.15em] uppercase px-3 py-2 inline-block border border-white/[0.08]">
                {{ listing.daysOnMarket }} Days
              </span>
            </div>

            <!-- Bottom info -->
            <div class="absolute bottom-0 left-0 right-0 p-5 md:p-6">
              <div class="flex items-end justify-between">
                <div>
                  <p class="text-white/35 text-[9px] tracking-[.25em] uppercase mb-1">{{ listing.location }}</p>
                  <h3 class="neg font-display font-bold text-white text-[1.1rem] sm:text-[1.25rem] leading-tight">
                    {{ listing.name }}
                  </h3>
                </div>
                <div class="text-right">
                  <p class="text-white/30 text-[8px] tracking-[.2em] uppercase mb-0.5">Sold For</p>
                  <span class="font-display font-bold text-white text-xl sm:text-2xl leading-none">
                    {{ listing.price }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Row 2: 3 tall portrait -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        <div
          v-for="(listing, i) in listings.slice(2)"
          :key="listing.name"
          class="group relative overflow-hidden cursor-pointer"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
          :style="{ transition: `all 1s ease ${600 + i * 150}ms` }"
        >
          <div class="relative aspect-[3/4] overflow-hidden">
            <NuxtImg
              :src="listing.img"
              :alt="listing.name"
              class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-[1.5s] ease-out"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-realty-dark/60 via-transparent to-transparent" />

            <!-- Sold badge -->
            <div class="absolute top-4 left-4">
              <span class="bg-realty-gold text-white text-[8px] font-semibold tracking-[.25em] uppercase px-3 py-1.5 inline-block">
                Sold
              </span>
            </div>

            <!-- Days badge -->
            <div class="absolute top-4 right-4">
              <span class="bg-realty-dark/60 backdrop-blur-sm text-white/70 text-[8px] tracking-[.15em] uppercase px-2.5 py-1.5 inline-block border border-white/[0.08]">
                {{ listing.daysOnMarket }}d
              </span>
            </div>

            <!-- Bottom info -->
            <div class="absolute bottom-0 left-0 right-0 p-4 md:p-5">
              <p class="text-white/30 text-[8px] tracking-[.25em] uppercase mb-1">{{ listing.location }}</p>
              <h3 class="neg font-display font-bold text-white text-[0.95rem] sm:text-[1.05rem] leading-tight mb-1.5">
                {{ listing.name }}
              </h3>
              <span class="font-display font-bold text-white/80 text-lg leading-none">
                {{ listing.price }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- ═══════════════ BOTTOM MARQUEE ═══════════════ -->
      <div
        class="mt-16 md:mt-20 overflow-hidden transition-all duration-1000 delay-[1000ms]"
        :class="loaded ? 'opacity-100' : 'opacity-0'"
      >
        <div class="listings-marquee flex whitespace-nowrap">
          <span
            v-for="n in 6"
            :key="n"
            class="font-display font-extrabold text-realty-dark/[0.03] text-[4rem] sm:text-[5rem] md:text-[6rem] uppercase tracking-[.1em] mx-8 select-none"
          >
            Halstead Realty
            <span class="text-realty-gold/10 mx-4">·</span>
          </span>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
.listings-view-btn {
  transition: background 0.35s ease, transform 0.2s ease;
}
.listings-view-btn:hover {
  background: #333;
  transform: translateY(-2px);
}
.listings-view-btn:active {
  transform: translateY(0);
}

/* ── MARQUEE ── */
.listings-marquee {
  animation: marquee-scroll 40s linear infinite;
}

@keyframes marquee-scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
</style>