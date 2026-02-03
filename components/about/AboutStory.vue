<template>
  <section class="relative bg-realty-cream overflow-hidden">

    <!-- Giant decorative "J." -->
    <div class="absolute top-16 -right-12 lg:right-0 pointer-events-none select-none overflow-hidden">
      <span class="neg font-display font-extrabold text-[12rem] sm:text-[16rem] md:text-[20rem] lg:text-[26rem] leading-none text-realty-dark/[0.018]">
        J.
      </span>
    </div>

    <div class="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

      <!-- Headline area -->
      <div class="pt-20 md:pt-28 lg:pt-36 pb-14 md:pb-20">
        <div class="flex items-center gap-3 mb-10 md:mb-14" data-aos="fade-up">
          <div class="w-2 h-2 rounded-full bg-realty-gold" />
          <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
            Who I Am
          </p>
        </div>

        <div data-aos="fade-up" data-aos-delay="50">
          <h2 class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2.4rem] sm:text-[3.2rem] md:text-[4.2rem] lg:text-[5rem] xl:text-[5.8rem]">
            I build <span class="gradient-text">relationships</span>.
          </h2>
        </div>

        <div class="h-[2px] w-20 md:w-28 bg-realty-gold mt-8 md:mt-10 rounded-full" data-aos="fade-right" data-aos-delay="150" />
      </div>

      <!-- Grid: Photo + Content -->
      <div class="grid lg:grid-cols-12 gap-8 lg:gap-6 pb-20 md:pb-28 lg:pb-36">

        <!-- Photo column -->
        <div class="lg:col-span-5 relative" data-aos="fade-right">
          <div class="relative">
            <div class="relative rounded-[1.2rem] overflow-hidden shadow-2xl shadow-realty-dark/10">
              <NuxtImg
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=85"
                alt="Jordan Halstead"
                class="w-full h-[460px] sm:h-[540px] md:h-[580px] lg:h-[640px] object-cover"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-realty-dark/40 via-transparent to-transparent" />

              <div class="absolute bottom-0 left-0 right-0 px-6 pb-6 md:px-8 md:pb-8">
                <p class="font-display italic text-white/80 text-2xl md:text-3xl">Jordan Halstead</p>
                <p class="text-white/30 text-[9px] tracking-[0.2em] uppercase mt-1">Est. 2016 &middot; Houston, Texas</p>
              </div>
            </div>

            <!-- Floating stat card -->
            <div class="absolute -bottom-6 -right-4 sm:right-6 lg:-right-8 z-20" data-aos="fade-up" data-aos-delay="300">
              <div class="bg-white rounded-2xl px-5 py-4 shadow-xl shadow-realty-dark/8 border border-realty-dark/[0.04]">
                <div class="flex items-center gap-4">
                  <div class="w-11 h-11 rounded-xl bg-realty-cream flex items-center justify-center">
                    <svg class="w-5 h-5 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </div>
                  <div>
                    <span class="neg font-display font-bold text-realty-dark text-2xl leading-none">10+</span>
                    <p class="text-realty-dark/35 text-[9px] tracking-wide mt-0.5">Years of Excellence</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="absolute -top-3 -left-3 w-24 h-24 border-l-2 border-t-2 border-realty-gold/20 rounded-tl-2xl pointer-events-none" />
          </div>
        </div>

        <!-- Content column -->
        <div class="lg:col-span-7 lg:pl-8 xl:pl-14">

          <div class="space-y-5 mb-12" data-aos="fade-up" data-aos-delay="100">
            <p class="text-realty-dark/55 text-[15px] md:text-[16px] leading-[1.85] max-w-[520px]">
              My journey in real estate began in commercial property, where I developed a keen eye for value and a deep understanding of market dynamics. After several years, I discovered my true calling in luxury residential real estate — helping discerning clients find homes that reflect their aspirations and lifestyle.
            </p>
            <p class="text-realty-dark/35 text-[14.5px] md:text-[15px] leading-[1.85] max-w-[520px]">
              In 2016, I founded Halstead Realty with a singular vision: to deliver an unmatched level of service to buyers and sellers in Houston's most coveted neighborhoods. Today, with over $200 million in career sales, I continue to set the standard for luxury real estate.
            </p>
          </div>

          <!-- Pull quote -->
          <div class="relative mb-14" data-aos="fade-up" data-aos-delay="200">
            <div class="bg-white rounded-2xl p-7 md:p-9 shadow-sm border border-realty-dark/[0.04] relative overflow-hidden">
              <span class="absolute -top-3 -left-1 font-display text-[7rem] leading-none text-realty-dark/[0.04] select-none pointer-events-none">"</span>
              <p class="font-display italic text-realty-dark/70 text-xl md:text-[1.4rem] leading-[1.55] max-w-[440px] relative z-10">
                Every client becomes family — and every home becomes a story worth telling.
              </p>
              <div class="flex items-center gap-3 mt-5 relative z-10">
                <div class="w-8 h-8 rounded-full overflow-hidden">
                  <NuxtImg
                    src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&q=80"
                    alt=""
                    class="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <div>
                  <p class="text-realty-dark/60 text-[11px] font-display font-semibold">Jordan Halstead</p>
                  <p class="text-realty-dark/25 text-[9px] tracking-wide">Luxury Real Estate Advisor</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-0 mb-14" data-aos="fade-up" data-aos-delay="250">
            <div class="about-stat pr-6 md:pr-8">
              <span class="neg font-display font-bold text-realty-dark text-[2rem] md:text-[2.6rem] leading-none">
                $200M<span class="text-realty-gold">+</span>
              </span>
              <p class="text-realty-dark/25 text-[9px] md:text-[10px] font-display tracking-[0.2em] uppercase mt-2.5">Career Sales</p>
            </div>
            <div class="about-stat border-l border-realty-dark/[0.06] pl-6 md:pl-8 pr-6 md:pr-8">
              <span class="neg font-display font-bold text-realty-dark text-[2rem] md:text-[2.6rem] leading-none">
                150<span class="text-realty-gold">+</span>
              </span>
              <p class="text-realty-dark/25 text-[9px] md:text-[10px] font-display tracking-[0.2em] uppercase mt-2.5">Families</p>
            </div>
            <div class="about-stat border-l border-realty-dark/[0.06] pl-6 md:pl-8">
              <span class="neg font-display font-bold text-realty-dark text-[2rem] md:text-[2.6rem] leading-none">
                98<span class="text-realty-gold">%</span>
              </span>
              <p class="text-realty-dark/25 text-[9px] md:text-[10px] font-display tracking-[0.2em] uppercase mt-2.5">Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-stat {
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.about-stat:hover {
  transform: translateY(-4px);
}
</style>
