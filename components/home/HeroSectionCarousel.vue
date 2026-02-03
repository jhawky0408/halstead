<script setup lang="ts">
const images = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80',
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80',
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&q=80',
]

const currentIndex = ref(0)

let interval: ReturnType<typeof setInterval>

onMounted(() => {
  interval = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % images.length
  }, 6000)
})

onUnmounted(() => {
  clearInterval(interval)
})
</script>

<template>
  <section class="relative min-h-[120vh] overflow-hidden">
    <!-- Full-bleed carousel images -->
    <div class="absolute inset-0">
      <div
        v-for="(img, index) in images"
        :key="index"
        class="absolute inset-0 transition-opacity duration-[2000ms] ease-in-out"
        :class="currentIndex === index ? 'opacity-100' : 'opacity-0'"
      >
        <NuxtImg
          :src="img"
          alt="Luxury property"
          class="w-full h-full object-cover object-top"
          :loading="index === 0 ? 'eager' : 'lazy'"
        />
      </div>
    </div>

    <!-- Light dark overlay for text readability -->
    <div class="absolute inset-0 bg-black/45"></div>
    <!-- Subtle left-side darken for text readability -->
    <div class="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent"></div>
    <!-- Fade to cream at the bottom -->
    <div class="absolute bottom-0 left-0 right-0 h-[30%] bg-gradient-to-b from-transparent to-realty-cream z-[1]"></div>

    <!-- Content overlay -->
    <div class="relative z-10 min-h-[120vh] flex flex-col justify-start px-6 md:px-10 lg:px-16 pt-48 md:pt-56 lg:pt-64 pb-40">
      <div class="max-w-8xl mx-auto w-full text-center">
        <div class="max-w-3xl mx-auto">
          <h1
            class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display text-white leading-[1.05] mb-5 md:mb-6"
            data-aos="fade-up"
          >
            Discover your ideal luxury home today
          </h1>
          <p
            class="text-white/70 text-sm md:text-base leading-relaxed mb-8 max-w-xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            With over a decade navigating Houston's most coveted neighborhoods. Your perfect home awaits just a search away.
          </p>
          <div data-aos="fade-up" data-aos-delay="200">
            <NuxtLink
              to="/listings"
              class="inline-block btn-glow text-white px-8 py-3.5 md:px-10 md:py-4 rounded-full text-sm font-semibold tracking-wide"
            >
              Explore Listings
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
