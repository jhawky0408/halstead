<script setup lang="ts">
const milestones = [
  { year: '2012', title: 'Career Beginnings', description: 'Earned real estate license and joined a top brokerage in Houston' },
  { year: '2014', title: 'Luxury Specialist', description: 'Achieved Certified Luxury Home Marketing Specialist designation' },
  { year: '2016', title: 'Halstead Realty Founded', description: 'Launched independent practice focused on luxury properties' },
  { year: '2020', title: '$100M Milestone', description: 'Surpassed $100 million in career sales volume' },
  { year: '2025', title: 'Today', description: 'Over $200M in sales, 150+ families served, top 1% agent in Houston' },
]
</script>

<template>
  <section class="bg-realty-cream py-20 md:py-28 lg:py-32 overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 mb-10 md:mb-14">
      <div class="flex items-center gap-3 mb-4" data-aos="fade-up">
        <div class="w-2 h-2 rounded-full bg-realty-gold" />
        <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
          My Journey
        </p>
      </div>
      <h2 class="neg font-display text-4xl md:text-5xl lg:text-6xl text-realty-dark" data-aos="fade-up">
        Career <span class="gradient-text">Milestones</span>
      </h2>
    </div>

    <!-- Horizontal scroll -->
    <div
      class="flex gap-5 overflow-x-auto no-scrollbar scroll-smooth pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] pr-6"
      data-aos="fade-up"
    >
      <div
        v-for="milestone in milestones"
        :key="milestone.year"
        class="relative flex-shrink-0 w-[280px] md:w-[320px] bg-white rounded-2xl p-7 shadow-lg shadow-black/5 overflow-hidden"
      >
        <!-- Gold accent line -->
        <div class="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-realty-gold via-realty-gold-light to-realty-gold-glow" />

        <!-- Giant year -->
        <span class="neg font-display font-extrabold text-[4rem] md:text-[5rem] leading-none text-realty-dark/30 select-none block mb-2">
          {{ milestone.year }}
        </span>

        <!-- Year pill -->
        <div class="inline-flex items-center gap-2 bg-realty-gold/10 rounded-full px-3 py-1 mb-4">
          <div class="w-1.5 h-1.5 rounded-full bg-realty-gold" />
          <span class="text-realty-gold text-[10px] font-display font-semibold tracking-wider">{{ milestone.year }}</span>
        </div>

        <h3 class="neg font-display text-realty-dark font-semibold text-lg mb-2">{{ milestone.title }}</h3>
        <p class="text-realty-dark/50 text-sm leading-relaxed">{{ milestone.description }}</p>
      </div>
    </div>
  </section>
</template>
