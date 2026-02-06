<script setup lang="ts">
const stats = [
  { value: '$200M', suffix: '+', label: 'Career Sales Volume' },
  { value: '10', suffix: '+', label: 'Years of Experience' },
  { value: '150', suffix: '+', label: 'Families Served' },
  { value: '98', suffix: '%', label: 'Client Satisfaction' },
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
    { threshold: 0.2 }
  )

  const el = document.querySelector('.stats-section')
  if (el) observer.observe(el)
})
</script>

<template>
  <section class="stats-section relative overflow-hidden bg-[#1a1a1a]">

    <!-- Subtle texture overlay -->
    <div class="absolute inset-0 opacity-[0.03] pointer-events-none"
         style="background-image: url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;none&quot; fill-rule=&quot;evenodd&quot;%3E%3Cg fill=&quot;%23ffffff&quot; fill-opacity=&quot;1&quot;%3E%3Cpath d=&quot;M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z&quot;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');" />

    <div class="relative z-10 max-w-6xl mx-auto px-6 md:px-10 lg:px-16 py-10 md:py-28 lg:py-12">

      <!-- Section header -->
      <div class="text-center mb-4 md:mb-4">
        <p
          class="text-white/25 text-[9px] md:text-[10px] tracking-[.4em] uppercase mb-4
                 transition-all duration-1000"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
        >
          By the Numbers
        </p>
        <div
          class="w-8 h-px bg-[#b8945a]/40 mx-auto transition-all duration-1000 delay-200"
          :class="loaded ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'"
        />
      </div>

      <!-- Stats row -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-y-10 md:gap-y-16">
        <div
          v-for="(stat, i) in stats"
          :key="stat.label"
          class="group relative text-center px-3 sm:px-4 md:px-6"
          :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
          :style="{ transition: `all 1s ease ${400 + i * 150}ms` }"
        >
          <!-- Vertical divider between items -->
          <div
            v-if="i > 0"
            class="absolute left-0 top-2 bottom-2 w-px bg-white/[0.06]"
            :class="{ 'hidden lg:block': i === 2, 'hidden sm:block': i === 1 || i === 3 }"
          />

          <!-- Value -->
          <div class="flex items-baseline justify-center gap-0.5 mb-3">
            <span class="stat-value font-display font-normal text-white leading-none tracking-[-0.03em]">
              {{ stat.value }}
            </span>
            <span class="stat-suffix font-display font-light text-[#b8945a] leading-none">
              {{ stat.suffix }}
            </span>
          </div>

          <!-- Decorative dash -->
          <div class="w-5 h-px bg-white/10 mx-auto mb-3 group-hover:w-8 group-hover:bg-[#b8945a]/40 transition-all duration-500" />

          <!-- Label -->
          <p class="text-white/30 text-[9px] md:text-[10px] tracking-[.25em] uppercase leading-relaxed group-hover:text-white/50 transition-colors duration-500">
            {{ stat.label }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stat-value {
  font-size: clamp(2.8rem, 5.5vw, 4.5rem);
}

.stat-suffix {
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
}
</style>