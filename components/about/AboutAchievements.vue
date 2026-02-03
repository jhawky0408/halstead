<script setup lang="ts">
const achievements = [
  {
    title: 'Top 1% Agent',
    detail: 'Houston Association of Realtors',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&q=80',
  },
  {
    title: 'CLHMS Designation',
    detail: 'Certified Luxury Home Marketing Specialist',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&q=80',
  },
  {
    title: 'Five Star Professional',
    detail: 'Awarded 8 consecutive years',
    image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=400&q=80',
  },
]
</script>

<template>
  <section class="relative overflow-hidden bg-realty-surface py-20 md:py-28 lg:py-32">

    <div class="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

      <div class="flex items-center gap-3 mb-4" data-aos="fade-up">
        <div class="accent-line"></div>
        <span class="eyebrow">Recognition</span>
      </div>

      <h2 class="neg font-display text-4xl md:text-5xl lg:text-6xl text-realty-dark mb-14 md:mb-20" data-aos="fade-up">
        Awards & <span class="gradient-text">Certifications</span>
      </h2>

      <div class="grid md:grid-cols-3 gap-6">
        <div
          v-for="(achievement, index) in achievements"
          :key="achievement.title"
          class="group relative overflow-hidden rounded-2xl bg-white shadow-warm-md"
          data-aos="fade-up"
          :data-aos-delay="index * 150"
        >
          <!-- Accent line -->
          <div class="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-realty-gold via-realty-gold-light to-realty-gold-glow z-10" />

          <NuxtImg
            :src="achievement.image"
            :alt="achievement.title"
            class="w-full h-80 object-cover group-hover:scale-[1.03] transition-transform duration-[1.2s] ease-out"
            width="400"
            height="320"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-realty-dark via-realty-dark/50 to-transparent" />

          <!-- Bottom overlay -->
          <div class="absolute bottom-4 left-4 right-4 bg-realty-dark/60 backdrop-blur-xl rounded-xl p-5 border border-white/10">
            <h3 class="neg font-display text-white font-semibold text-xl mb-1">{{ achievement.title }}</h3>
            <p class="text-white/50 text-sm">{{ achievement.detail }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
