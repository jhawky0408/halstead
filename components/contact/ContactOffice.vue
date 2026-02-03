<template>
  <section class="relative overflow-hidden bg-realty-surface py-20 md:py-28 lg:py-32">

    <div class="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

      <div class="flex items-center gap-3 mb-4" data-aos="fade-up">
        <div class="accent-line"></div>
        <span class="eyebrow">My Office</span>
      </div>

      <h2 class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2.4rem] sm:text-[3.2rem] md:text-[4.2rem] lg:text-[5rem] mb-14 md:mb-20" data-aos="fade-up">
        Visit <span class="gradient-text">Me</span>
      </h2>

      <!-- Office image with overlay -->
      <div class="relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-warm-lg" data-aos="fade-up" data-aos-delay="100">
        <NuxtImg
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=85"
          alt="Halstead Realty office"
          class="w-full h-[400px] sm:h-[480px] md:h-[540px] lg:h-[600px] object-cover"
          loading="lazy"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-realty-dark via-realty-dark/40 to-transparent" />
        <div class="absolute inset-0 bg-gradient-to-r from-realty-dark/50 via-transparent to-transparent" />

        <!-- Overlay card -->
        <div class="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-auto md:max-w-[520px]">
          <div class="bg-realty-dark/60 backdrop-blur-xl rounded-2xl p-6 md:p-8 border border-white/10">

            <h3 class="neg font-display text-white font-semibold text-2xl md:text-3xl mb-6">
              Galleria Area Office
            </h3>

            <div class="space-y-4 mb-6">
              <!-- Address -->
              <div class="flex items-start gap-3">
                <div class="w-9 h-9 rounded-lg bg-white/[0.06] flex items-center justify-center shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <div>
                  <p class="text-white/70 text-sm leading-relaxed">2929 Westheimer Road, Suite 400</p>
                  <p class="text-white/40 text-sm">Houston, TX 77098</p>
                </div>
              </div>

              <!-- Phone -->
              <div class="flex items-start gap-3">
                <div class="w-9 h-9 rounded-lg bg-white/[0.06] flex items-center justify-center shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                </div>
                <a href="tel:+17135550100" class="text-white/70 text-sm hover:text-realty-gold transition-colors">(713) 555-0100</a>
              </div>

              <!-- Hours -->
              <div class="flex items-start gap-3">
                <div class="w-9 h-9 rounded-lg bg-white/[0.06] flex items-center justify-center shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div class="text-white/70 text-sm leading-relaxed">
                  <p>Mon–Fri: 9am – 6pm</p>
                  <p class="text-white/40">Sat: 10am – 4pm &middot; Sun: By appointment</p>
                </div>
              </div>
            </div>

            <!-- Get Directions pill -->
            <a
              href="#"
              class="group inline-flex items-center gap-2.5 bg-white/[0.08] hover:bg-white text-white hover:text-realty-dark
                     text-[10px] font-display font-semibold tracking-[0.15em] uppercase
                     px-6 py-3 rounded-full border border-white/[0.12] transition-all duration-300"
            >
              Get Directions
              <svg class="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
