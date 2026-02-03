<script setup lang="ts">
const testimonials = [
  {
    quote: 'Jordan made our dream of owning a River Oaks home a reality. Her market knowledge and negotiation skills are truly unmatched.',
    name: 'David & Rachel Chen',
    detail: 'River Oaks · $5.8M',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  },
  {
    quote: 'Her expertise in the Memorial area is extraordinary. She found us the perfect estate before it even hit the market.',
    name: 'Michael Torres',
    detail: 'Memorial · $4.2M',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
  },
  {
    quote: 'Professional, knowledgeable, and genuinely caring. Jordan made selling our family home a seamless experience.',
    name: 'Jennifer Williams',
    detail: 'West University · $3.1M',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
  },
  {
    quote: 'Jordan\'s attention to detail and deep understanding of the luxury market helped us find exactly what we were looking for.',
    name: 'Andrew & Lisa Park',
    detail: 'Tanglewood · $6.5M',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
  },
]
</script>

<template>
  <section class="relative bg-realty-cream py-20 md:py-28 lg:py-32 overflow-hidden">

    <!-- Header -->
    <div class="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 mb-12 md:mb-16">
      <div class="flex items-center gap-3 mb-4" data-aos="fade-up">
        <div class="accent-line"></div>
        <span class="eyebrow">Client Stories</span>
      </div>
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h2
          class="neg font-display text-4xl md:text-5xl lg:text-6xl text-realty-dark"
          data-aos="fade-up"
        >
          What My Clients Say
        </h2>
        <p class="text-realty-dark/40 text-sm font-medium" data-aos="fade-up">
          <span class="text-realty-gold font-display text-lg font-bold">4.9/5</span> average rating from 150+ clients
        </p>
      </div>
    </div>

    <!-- Marquee row 1 (left) -->
    <div class="marquee-wrapper mb-6">
      <div class="marquee-track marquee-left">
        <template v-for="pass in 2" :key="'a' + pass">
          <div
            v-for="(t, i) in testimonials"
            :key="pass + '-' + i"
            class="testimonial-card"
          >
            <div class="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-realty-gold via-realty-gold-light to-realty-gold-glow" />
            <span class="absolute top-4 right-6 text-6xl font-display text-realty-gold/10 leading-none select-none">&ldquo;</span>

            <!-- Stars -->
            <div class="flex gap-1 mb-5">
              <svg v-for="s in 5" :key="s" class="w-4 h-4 text-realty-gold" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>

            <!-- Quote -->
            <p class="text-realty-dark font-display text-lg leading-relaxed mb-8">
              "{{ t.quote }}"
            </p>

            <!-- Author -->
            <div class="flex items-center gap-4 mt-auto">
              <NuxtImg
                :src="t.image"
                :alt="t.name"
                class="w-12 h-12 rounded-full object-cover ring-2 ring-realty-gold/20"
                width="96"
                height="96"
                loading="lazy"
              />
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-sm font-semibold text-realty-dark">{{ t.name }}</span>
                  <svg class="w-4 h-4 text-realty-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                </div>
                <div class="text-xs text-realty-gold font-medium">{{ t.detail }}</div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>

    <!-- Marquee row 2 (right, reversed order) -->
    <div class="marquee-wrapper">
      <div class="marquee-track marquee-right">
        <template v-for="pass in 2" :key="'b' + pass">
          <div
            v-for="(t, i) in [...testimonials].reverse()"
            :key="pass + '-r-' + i"
            class="testimonial-card"
          >
            <div class="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-realty-gold via-realty-gold-light to-realty-gold-glow" />
            <span class="absolute top-4 right-6 text-6xl font-display text-realty-gold/10 leading-none select-none">&ldquo;</span>

            <!-- Stars -->
            <div class="flex gap-1 mb-5">
              <svg v-for="s in 5" :key="s" class="w-4 h-4 text-realty-gold" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>

            <!-- Quote -->
            <p class="text-realty-dark font-display text-lg leading-relaxed mb-8">
              "{{ t.quote }}"
            </p>

            <!-- Author -->
            <div class="flex items-center gap-4 mt-auto">
              <NuxtImg
                :src="t.image"
                :alt="t.name"
                class="w-12 h-12 rounded-full object-cover ring-2 ring-realty-gold/20"
                width="96"
                height="96"
                loading="lazy"
              />
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-sm font-semibold text-realty-dark">{{ t.name }}</span>
                  <svg class="w-4 h-4 text-realty-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                </div>
                <div class="text-xs text-realty-gold font-medium">{{ t.detail }}</div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>

    <!-- Edge fades -->
    <div class="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-realty-cream to-transparent z-10" />
    <div class="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-realty-cream to-transparent z-10" />

  </section>
</template>

<style scoped>
.marquee-wrapper {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.marquee-track {
  display: flex;
  gap: 1.5rem;
  width: max-content;
}

.marquee-left {
  animation: marquee-scroll-left 40s linear infinite;
}

.marquee-right {
  animation: marquee-scroll-right 40s linear infinite;
}

.marquee-wrapper:hover .marquee-track {
  animation-play-state: paused;
}

.testimonial-card {
  position: relative;
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(44, 40, 37, 0.06);
  width: min(380px, 85vw);
  flex-shrink: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

@keyframes marquee-scroll-left {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

@keyframes marquee-scroll-right {
  0% { transform: translateX(-50%); }
  100% { transform: translateX(0); }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-left,
  .marquee-right {
    animation: none;
  }
}
</style>
