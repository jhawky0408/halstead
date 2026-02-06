<script setup lang="ts">
const route = useRoute()
const { getBySlug } = useListings()

const listing = computed(() => getBySlug(route.params.slug as string))

// 404 if listing not found
if (!listing.value) {
  throw createError({ statusCode: 404, statusMessage: 'Listing not found' })
}

// SEO
useHead({
  title: `Open House: ${listing.value.name} | Jordan Halstead`,
  meta: [
    { name: 'description', content: `Open House — ${listing.value.name} at ${listing.value.address}. ${listing.value.beds} bed, ${listing.value.baths} bath, ${listing.value.sqft} sq ft in ${listing.value.neighborhood}. $${listing.value.price}. Schedule your private tour today.` },
    { property: 'og:title', content: `Open House: ${listing.value.name} | $${listing.value.price}` },
    { property: 'og:description', content: listing.value.description.slice(0, 160) },
    { property: 'og:image', content: listing.value.image },
    { property: 'og:type', content: 'website' },
  ],
})

// Sticky CTA bar visibility
const showSticky = ref(false)

const handleScroll = () => {
  showSticky.value = window.scrollY > 600
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const scrollToForm = () => {
  document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div v-if="listing">
    <!-- 1. Hero -->
    <OpenHouseHero :listing="listing" />

    <!-- 2. Quick Stats Bar -->
    <OpenHouseQuickStats :listing="listing" />

    <!-- 3. Lead Form (light) -->
    <OpenHouseLeadForm :listing="listing" variant="light" />

    <!-- 4. Photo Gallery -->
    <OpenHouseGallery :listing="listing" />

    <!-- 5. Video Tour -->
    <OpenHouseVideo :listing="listing" />

    <!-- 6. Virtual Tour -->
    <OpenHouseVirtualTour :listing="listing" />

    <!-- 7. Property Details -->
    <OpenHouseDetails :listing="listing" />

    <!-- 8. Agent -->
    <OpenHouseAgent :listing="listing" />

    <!-- 9. Lead Form (dark) -->
    <OpenHouseLeadForm :listing="listing" variant="dark" />

    <!-- Sticky bottom CTA bar -->
    <Transition name="slide-up">
      <div
        v-show="showSticky"
        class="fixed bottom-0 left-0 right-0 z-50 bg-realty-dark/95 backdrop-blur-md border-t border-white/[0.08]"
      >
        <div class="max-w-[1400px] mx-auto px-4 md:px-10 lg:px-16 py-3 md:py-4 flex items-center justify-between gap-4">
          <!-- Property info -->
          <div class="flex items-center gap-4 min-w-0">
            <NuxtImg
              :src="listing.image"
              :alt="listing.name"
              class="w-10 h-10 md:w-12 md:h-12 rounded-lg object-cover shrink-0 hidden sm:block"
            />
            <div class="min-w-0">
              <h4 class="text-white font-display font-semibold text-sm md:text-base truncate">{{ listing.name }}</h4>
              <p class="text-white/40 text-[10px] md:text-xs truncate">
                {{ listing.neighborhood }} · ${{ listing.price }}
              </p>
            </div>
          </div>

          <!-- CTA button -->
          <button
            @click="scrollToForm"
            class="shrink-0 btn-glow text-white text-[10px] md:text-[11px] font-display font-semibold tracking-[.12em] uppercase px-5 md:px-7 py-3 rounded-full"
          >
            Get Full Details
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease;
}
.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>
