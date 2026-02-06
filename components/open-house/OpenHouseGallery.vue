<script setup lang="ts">
import type { Listing } from '~/composables/useListings'

const props = defineProps<{
  listing: Listing
}>()

const selectedImage = ref<string | null>(null)
const selectedIndex = ref(0)

const openLightbox = (img: string, index: number) => {
  selectedImage.value = img
  selectedIndex.value = index
}

const closeLightbox = () => {
  selectedImage.value = null
}

const nextImage = () => {
  selectedIndex.value = (selectedIndex.value + 1) % props.listing.gallery.length
  selectedImage.value = props.listing.gallery[selectedIndex.value]
}

const prevImage = () => {
  selectedIndex.value = (selectedIndex.value - 1 + props.listing.gallery.length) % props.listing.gallery.length
  selectedImage.value = props.listing.gallery[selectedIndex.value]
}

const handleKeydown = (e: KeyboardEvent) => {
  if (!selectedImage.value) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowRight') nextImage()
  if (e.key === 'ArrowLeft') prevImage()
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <section class="relative bg-realty-cream overflow-hidden">
    <div class="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-20 md:py-28">
      <!-- Heading -->
      <div class="mb-10 md:mb-14" data-aos="fade-up">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-2 h-2 rounded-full bg-realty-gold" />
          <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
            Photo Gallery
          </p>
        </div>
        <h2 class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2rem] sm:text-[2.6rem] md:text-[3.4rem]">
          Explore the <span class="gradient-text">Property</span>
        </h2>
      </div>

      <!-- Gallery grid -->
      <div class="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        <div
          v-for="(img, i) in listing.gallery"
          :key="i"
          class="group relative overflow-hidden cursor-pointer"
          :class="i === 0 ? 'col-span-2 row-span-2' : ''"
          data-aos="fade-up"
          :data-aos-delay="i * 75"
          @click="openLightbox(img, i)"
        >
          <div
            class="relative overflow-hidden"
            :class="i === 0 ? 'aspect-[4/3]' : 'aspect-square'"
          >
            <NuxtImg
              :src="img"
              :alt="`${listing.name} - Photo ${i + 1}`"
              class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-[1.2s] ease-out"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-realty-dark/0 group-hover:bg-realty-dark/20 transition-colors duration-300" />

            <!-- Zoom icon on hover -->
            <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div class="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
                </svg>
              </div>
            </div>

            <!-- Photo count on last visible image -->
            <div
              v-if="i === listing.gallery.length - 1"
              class="absolute bottom-3 right-3 bg-realty-dark/70 backdrop-blur-sm text-white text-[10px] tracking-wider px-3 py-1.5 rounded-full"
            >
              {{ listing.gallery.length }} Photos
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition name="lightbox">
        <div
          v-if="selectedImage"
          class="fixed inset-0 z-[100] bg-realty-dark/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          @click.self="closeLightbox"
        >
          <!-- Close button -->
          <button
            @click="closeLightbox"
            class="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Navigation -->
          <button
            @click="prevImage"
            class="absolute left-2 md:left-6 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button
            @click="nextImage"
            class="absolute right-2 md:right-6 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

          <!-- Image -->
          <img
            :src="selectedImage"
            :alt="`${listing.name} - Photo ${selectedIndex + 1}`"
            class="max-w-full max-h-[85vh] object-contain rounded-lg"
          />

          <!-- Counter -->
          <div class="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 text-sm font-display">
            {{ selectedIndex + 1 }} / {{ listing.gallery.length }}
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.3s ease;
}
.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}
</style>
