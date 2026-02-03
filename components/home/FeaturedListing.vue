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

onMounted(async () => {
  await document.fonts.ready
  setTimeout(() => { loaded.value = true }, 50)
})

const stats = computed(() => [
  { value: props.listing.beds, label: 'Beds' },
  { value: props.listing.baths, label: 'Baths' },
  { value: props.listing.sqft, label: 'Sq Ft' },
  { value: props.listing.lotSize, label: 'Acres' },
])
</script>

<template>
  <section class="relative bg-realty-cream overflow-hidden">
    <div class="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

      <!-- Section header -->
      <div class="pt-20 md:pt-28 lg:pt-6">
        <div class="flex items-center gap-3 mb-6" data-aos="fade-up">
          <div class="w-2 h-2 rounded-full bg-realty-gold" />
          <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
            Featured Listing
          </p>
        </div>
      </div>

      <!-- Giant text + overlapping image -->
      <div class="relative">

        <!-- Giant background text -->
        <h2
          class="relative z-20 font-display font-extrabold text-[5rem] sm:text-[7rem] md:text-[10rem] lg:text-[13rem] xl:text-[16rem]
                 leading-[0.85] tracking-tighter select-none
                 transition-all duration-1000 gradient-text-light"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
        >
          Featured<span>.</span>
        </h2>

        <!-- Image overlapping up -->
        <div class="relative -mt-10 sm:-mt-16 md:-mt-24 lg:-mt-36 xl:-mt-48 z-10">
          <div
            class="relative rounded-2xl lg:rounded-3xl overflow-hidden bg-realty-dark
                   transition-all duration-1000 delay-150"
            :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
          >
            <NuxtImg
              :src="listing.image"
              :alt="listing.address"
              class="w-full h-[320px] sm:h-[400px] md:h-[500px] lg:h-[580px] xl:h-[640px] object-cover"
              loading="lazy"
            />

            <!-- Gradients -->
            <div class="absolute inset-0 bg-gradient-to-t from-realty-dark/90 via-realty-dark/5 to-transparent" />
            <div class="absolute inset-0 bg-gradient-to-r from-realty-dark/30 via-transparent to-transparent" />

            <!-- Price -->
            <div class="absolute top-5 right-5 md:top-7 md:right-7 text-right">
              <p class="text-white/40 text-[9px] font-display tracking-[0.2em] uppercase mb-1">Asking Price</p>
              <span class="font-display font-bold text-white text-2xl sm:text-3xl md:text-4xl leading-none tracking-tight">
                {{ listing.price }}
              </span>
            </div>

            <!-- Bottom: Badges + Address + Stats -->
            <div class="absolute bottom-0 left-0 right-0 p-5 md:p-7 lg:p-9">

              <!-- Status badges -->
              <div class="flex items-center gap-2 mb-4">
                <div class="bg-white rounded-full px-4 py-1.5 shadow-lg flex items-center h-7">
                  <span class="font-display font-semibold text-realty-dark text-[10px] tracking-[0.12em] uppercase leading-none">
                    {{ listing.status }}
                  </span>
                </div>
                <div
                  v-if="listing.tag"
                  class="bg-realty-gold/90 backdrop-blur-sm rounded-full px-4 py-1.5 flex items-center h-7"
                >
                  <span class="font-display font-semibold text-white text-[10px] tracking-[0.12em] uppercase leading-none">
                    {{ listing.tag }}
                  </span>
                </div>
              </div>

              <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-5">

                <!-- Address -->
                <div>
                  <p class="text-white/35 text-[9px] font-display tracking-[0.25em] uppercase mb-2">
                    {{ listing.neighborhood }}, {{ listing.city }}
                  </p>
                  <h3 class="font-display text-white text-2xl sm:text-3xl md:text-4xl lg:text-[2.8rem] leading-[1.05]">
                    {{ listing.address.split(' ').slice(0, -1).join(' ') }}
                    <span class="font-display italic text-realty-gold-light">
                      {{ listing.address.split(' ').slice(-1)[0] }}
                    </span>
                  </h3>
                </div>

                <!-- Stats -->
                <div class="flex items-center gap-4 md:gap-5">
                  <template v-for="(stat, i) in stats" :key="stat.label">
                    <div v-if="i > 0" class="w-px h-8 bg-white/10" />
                    <div class="text-center stat-lift">
                      <span class="font-display font-bold text-white text-xl md:text-2xl leading-none">
                        {{ stat.value }}
                      </span>
                      <p class="text-white/35 text-[8px] font-display tracking-[0.15em] uppercase mt-1">
                        {{ stat.label }}
                      </p>
                    </div>
                  </template>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <!-- Bottom details bar -->
      <div class="py-10 md:py-14 lg:py-16">
        <div
          class="grid md:grid-cols-12 gap-8 md:gap-6 items-start
                 transition-all duration-1000 delay-500"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'"
        >

          <!-- Description -->
          <div class="md:col-span-5 lg:col-span-4">
            <p class="text-realty-dark/50 text-[14px] md:text-[15px] leading-[1.85] max-w-[380px]">
              {{ listing.description }}
            </p>
          </div>

          <!-- Features grid -->
          <div class="md:col-span-4 lg:col-span-4">
            <div class="grid grid-cols-2 gap-x-6 gap-y-3">
              <div
                v-for="feature in listing.features"
                :key="feature"
                class="flex items-center gap-2"
              >
                <div class="w-1 h-1 rounded-full bg-realty-gold" />
                <span class="text-realty-dark/40 text-[11px] font-display tracking-wide">{{ feature }}</span>
              </div>
            </div>
          </div>

          <!-- CTAs -->
          <div class="md:col-span-3 lg:col-span-4 flex flex-col sm:flex-row md:flex-col lg:flex-row items-start sm:items-center md:items-end lg:items-center gap-3 md:justify-end">
            <NuxtLink
              :to="listing.slug"
              class="group inline-flex items-center gap-3 bg-realty-dark text-realty-cream text-[11px]
                     font-display font-semibold tracking-[0.15em] uppercase px-7 py-3.5 rounded-full
                     hover:bg-realty-gold transition-colors duration-300"
            >
              View Listing
              <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </NuxtLink>
            <NuxtLink
              to="/contact"
              class="group inline-flex items-center gap-2 text-realty-dark/30 text-[11px] font-display
                     tracking-[0.12em] uppercase hover:text-realty-dark transition-colors duration-300"
            >
              Schedule Tour
              <svg class="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </NuxtLink>
          </div>

        </div>

        <!-- Bottom divider -->
        <div class="h-px w-full bg-realty-dark/[0.06] mt-10 md:mt-14" />
      </div>

    </div>
  </section>
</template>

<style scoped>
.stat-lift {
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}
.stat-lift:hover {
  transform: translateY(-3px);
}
</style>
