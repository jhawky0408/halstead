<script setup lang="ts">
interface FeaturedListing {
  address: string
  neighborhood: string
  city: string
  price: string
  beds: number | string
  baths: number | string
  sqft: string
  lotSize: string
  image: string
  description: string
  features: string[]
  status: string
  tag?: string
  slug: string
}

const props = withDefaults(defineProps<{
  listing?: FeaturedListing
}>(), {
  listing: () => ({
    address: '3421 River Oaks Boulevard',
    neighborhood: 'River Oaks',
    city: 'Houston',
    price: '$4.85M',
    beds: 5,
    baths: '4.5',
    sqft: '6,200',
    lotSize: '.45',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80',
    description: 'An architectural masterpiece nestled in the heart of River Oaks. Grand foyer, chef\'s kitchen, resort-style pool, and a private garden terrace — designed for elevated living.',
    features: ['Resort-Style Pool', 'Chef\'s Kitchen', 'Smart Home', 'Wine Cellar', '3-Car Garage', 'Guest Suite'],
    status: 'Just Listed',
    tag: 'Exclusive',
    slug: '/listings/river-oaks-estate',
  }),
})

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
  const el = document.querySelector('.featured-section')
  if (el) observer.observe(el)
})

const stats = computed(() => [
  { value: props.listing.beds, label: 'Beds' },
  { value: props.listing.baths, label: 'Baths' },
  { value: props.listing.sqft, label: 'Sq Ft' },
  { value: props.listing.lotSize, label: 'Acres' },
])

const romanNumerals = ['I', 'II', 'III', 'IV', 'V', 'VI']
</script>

<template>
  <section class="featured-section relative bg-realty-cream overflow-hidden">

    <!-- ═══════════════ HEADING (original style) ═══════════════ -->
    <div class="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 pt-20 md:pt-28 lg:pt-32 pb-10 md:pb-14">
      <div
        class="flex items-center gap-3 mb-6 transition-all duration-1000"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
      >
        <div class="w-2 h-2 rounded-full bg-realty-gold" />
        <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
          Featured Listing
        </p>
      </div>

      <h2
        class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2rem] sm:text-[2.6rem] md:text-[3.4rem] lg:text-[4rem] xl:text-[4.6rem]
               transition-all duration-1000 delay-150"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
      >
        Featured <span class="gradient-text">Property</span>
      </h2>

      <div
        class="h-[2px] w-20 md:w-28 bg-realty-gold mt-6 md:mt-8 rounded-full transition-all duration-1000 delay-300"
        :class="loaded ? 'opacity-100 scale-x-100 origin-left' : 'opacity-0 scale-x-0 origin-left'"
      />
    </div>

    <!-- ═══════════════ FULL-WIDTH CINEMATIC IMAGE ═══════════════ -->
    <div
      class="relative w-full transition-all duration-[1200ms] delay-200"
      :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
    >
      <div class="relative">
        <NuxtImg
          :src="listing.image"
          :alt="listing.address"
          class="w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] object-cover"
          loading="lazy"
        />

        <!-- Gradient overlays -->
        <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div class="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent" />

        <!-- Status + Tag — top left -->
        <div
          class="absolute top-6 left-6 md:top-10 md:left-10 lg:left-16 flex items-center gap-2 z-10
                 transition-all duration-1000 delay-500"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'"
        >
          <div class="bg-white px-5 py-2.5 flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-realty-gold animate-pulse" />
            <span class="text-realty-dark text-[10px] font-semibold tracking-[.25em] uppercase">
              {{ listing.status }}
            </span>
          </div>
          <div v-if="listing.tag" class="bg-realty-gold px-5 py-2.5">
            <span class="text-white text-[10px] font-semibold tracking-[.25em] uppercase">
              {{ listing.tag }}
            </span>
          </div>
        </div>

        <!-- Price — top right -->
        <div
          class="absolute top-6 right-6 md:top-10 md:right-10 lg:right-16 text-right z-10
                 transition-all duration-1000 delay-[550ms]"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'"
        >
          <p class="text-white/35 text-[9px] tracking-[.3em] uppercase mb-1">Asking Price</p>
          <span class="font-display font-bold text-white text-2xl sm:text-3xl md:text-5xl lg:text-6xl leading-none tracking-tight">
            {{ listing.price }}
          </span>
        </div>

        <!-- Bottom content overlay -->
        <div class="absolute bottom-0 left-0 right-0 px-5 sm:px-6 md:px-10 lg:px-16 pb-8 sm:pb-12 md:pb-16 lg:pb-20 z-10">
          <div
            class="max-w-[1400px] mx-auto transition-all duration-1000 delay-[600ms]"
            :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
          >
            <!-- Neighborhood -->
            <p class="text-white/40 text-[9px] md:text-[10px] tracking-[.35em] uppercase mb-2">
              {{ listing.neighborhood }} · {{ listing.city }}
            </p>

            <!-- Address — large -->
            <h3 class="neg font-display font-extrabold text-white featured-address leading-[1.05] tracking-tight mb-6 md:mb-8">
              {{ listing.address }}
            </h3>

            <!-- Stats row inline -->
            <div class="flex items-center gap-3 sm:gap-5 md:gap-7">
              <template v-for="(stat, i) in stats" :key="stat.label">
                <div v-if="i > 0" class="w-px h-7 bg-white/15" />
                <div class="text-center">
                  <span class="font-display font-bold text-white text-lg md:text-xl lg:text-2xl leading-none">
                    {{ stat.value }}
                  </span>
                  <p class="text-white/30 text-[7px] md:text-[8px] tracking-[.2em] uppercase mt-1">
                    {{ stat.label }}
                  </p>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ═══════════════ DETAILS BAR BELOW IMAGE ═══════════════ -->
    <div class="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-12 md:py-16 lg:py-20">
      <div
        class="grid md:grid-cols-3 gap-10 md:gap-12 lg:gap-16 transition-all duration-1000 delay-[800ms]"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'"
      >

        <!-- Description -->
        <div>
          <p class="text-realty-dark/50 text-[14px] md:text-[15px] leading-[1.85] max-w-[380px]">
            {{ listing.description }}
          </p>
        </div>

        <!-- Features — Roman numeral list -->
        <div>
          <div class="space-y-3.5">
            <div
              v-for="(feature, i) in listing.features"
              :key="feature"
              class="group flex items-center gap-3"
            >
              <span class="text-realty-gold text-[11px] font-display tracking-wide shrink-0 w-5">
                {{ romanNumerals[i] }}.
              </span>
              <span class="text-realty-dark/40 text-[12px] uppercase tracking-[.08em] group-hover:text-realty-dark transition-colors duration-300">
                {{ feature }}
              </span>
            </div>
          </div>
        </div>

        <!-- CTAs -->
        <div class="flex flex-col items-start md:items-end justify-center gap-4">
          <NuxtLink
            :to="listing.slug"
            class="featured-btn inline-flex items-center justify-center
                   bg-realty-dark text-realty-cream text-[10px] sm:text-[11px] font-semibold tracking-[.25em] uppercase
                   px-10 sm:px-12 py-[16px] sm:py-[18px] min-w-[200px]"
          >
            View Property
          </NuxtLink>
          <NuxtLink
            to="/contact"
            class="inline-flex items-center gap-2
                   text-realty-dark/30 text-[10px] sm:text-[11px] font-semibold tracking-[.2em] uppercase
                   hover:text-realty-dark transition-colors duration-300"
          >
            Schedule Tour
            <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </NuxtLink>
        </div>
      </div>

      <!-- Bottom divider -->
      <div class="h-px w-full bg-realty-dark/[0.06] mt-12 md:mt-16" />
    </div>
  </section>
</template>

<style scoped>
.featured-address {
  font-size: clamp(1.4rem, 4.5vw, 3.8rem);
}

.featured-btn {
  transition: background 0.35s ease, transform 0.2s ease, box-shadow 0.35s ease;
}
.featured-btn:hover {
  background: #333;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px -6px rgba(0, 0, 0, 0.3);
}
.featured-btn:active {
  transform: translateY(0);
}
</style>