<script setup lang="ts">
const { getByCategory, categories } = useListings()

const activeCategory = ref('all')

const currentItems = computed(() => getByCategory(activeCategory.value))
</script>

<template>
  <section class="relative bg-realty-cream overflow-hidden py-20 md:py-28 lg:py-32">

    <!-- Giant decorative "P." -->
    <div class="absolute top-16 -right-12 lg:right-0 pointer-events-none select-none overflow-hidden">
      <span class="neg font-display font-extrabold text-[12rem] sm:text-[16rem] md:text-[20rem] lg:text-[26rem] leading-none text-realty-dark/[0.018]">
        P.
      </span>
    </div>

    <div class="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

      <!-- Header -->
      <div class="mb-12 md:mb-16">
        <div class="flex items-center gap-3 mb-4" data-aos="fade-up">
          <div class="w-2 h-2 rounded-full bg-realty-gold" />
          <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
            My Properties
          </p>
        </div>

        <h2 class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2.4rem] sm:text-[3.2rem] md:text-[4.2rem] lg:text-[5rem] mb-10 md:mb-14" data-aos="fade-up">
          Explore My <span class="gradient-text">Portfolio</span>
        </h2>

        <!-- Category filter -->
        <div class="flex flex-wrap gap-2" data-aos="fade-up" data-aos-delay="100">
          <button
            v-for="category in categories"
            :key="category.id"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[11px] font-display font-semibold tracking-[0.1em] uppercase transition-all duration-300"
            :class="activeCategory === category.id
              ? 'bg-realty-gold text-white shadow-lg shadow-realty-gold/20'
              : 'bg-white text-realty-dark/40 hover:text-realty-dark/70 shadow-sm'"
            @click="activeCategory = category.id"
          >
            <div
              v-if="activeCategory === category.id"
              class="w-1.5 h-1.5 rounded-full bg-white"
            />
            {{ category.name }}
          </button>
        </div>
      </div>

      <!-- Property grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
        <NuxtLink
          v-for="(item, index) in currentItems"
          :key="item.slug"
          :to="`/listings/${item.slug}`"
          class="group relative bg-white rounded-2xl overflow-hidden shadow-lg shadow-black/5 listing-card cursor-pointer"
          data-aos="fade-up"
          :data-aos-delay="(index % 6) * 80"
        >
          <!-- Image -->
          <div class="relative h-56 overflow-hidden">
            <NuxtImg
              :src="item.image"
              :alt="item.name"
              class="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            <!-- Featured badge -->
            <div
              v-if="item.featured"
              class="absolute top-4 left-4 bg-realty-gold/90 backdrop-blur-sm rounded-full px-3.5 py-1.5 flex items-center gap-1.5"
            >
              <div class="w-1 h-1 rounded-full bg-white" />
              <span class="font-display font-semibold text-white text-[9px] tracking-[0.12em] uppercase leading-none">
                Featured
              </span>
            </div>

            <!-- Price pill -->
            <div class="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-1.5 shadow-lg">
              <span class="neg font-display font-bold text-realty-dark text-sm leading-none">
                ${{ item.price }}
              </span>
            </div>
          </div>

          <!-- Content -->
          <div class="p-5 md:p-6">
            <h3 class="neg font-display text-realty-dark font-semibold text-lg mb-1 group-hover:text-realty-gold transition-colors duration-300">
              {{ item.name }}
            </h3>
            <p class="text-realty-dark/35 text-[11px] font-display tracking-[0.15em] uppercase mb-5">
              {{ item.address }}
            </p>

            <!-- Stats row -->
            <div class="flex items-center gap-0">
              <div class="pr-4">
                <span class="neg font-display font-bold text-realty-dark text-lg leading-none">{{ item.beds }}</span>
                <p class="text-realty-dark/25 text-[8px] font-display tracking-[0.15em] uppercase mt-0.5">Beds</p>
              </div>
              <div class="border-l border-realty-dark/[0.06] pl-4 pr-4">
                <span class="neg font-display font-bold text-realty-dark text-lg leading-none">{{ item.baths }}</span>
                <p class="text-realty-dark/25 text-[8px] font-display tracking-[0.15em] uppercase mt-0.5">Baths</p>
              </div>
              <div class="border-l border-realty-dark/[0.06] pl-4">
                <span class="neg font-display font-bold text-realty-dark text-lg leading-none">{{ item.sqft }}</span>
                <p class="text-realty-dark/25 text-[8px] font-display tracking-[0.15em] uppercase mt-0.5">Sq Ft</p>
              </div>
            </div>

            <!-- Animated underline -->
            <div class="relative h-px w-full bg-realty-dark/[0.04] overflow-hidden rounded-full mt-5">
              <div class="absolute inset-y-0 left-0 w-0 group-hover:w-full bg-gradient-to-r from-realty-gold/70 via-realty-gold/40 to-transparent transition-all duration-700 ease-out rounded-full" />
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.listing-card {
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease;
}
.listing-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
}
</style>
