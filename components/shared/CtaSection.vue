<template>
  <section class="relative overflow-hidden bg-[#2C2825] py-24 md:py-32 lg:py-40">

    <!-- Ambient glows -->
    <div class="absolute top-20 left-1/4 w-[600px] h-[600px] bg-realty-gold/[0.04] rounded-full blur-[180px] pointer-events-none animate-pulse-soft" />
    <div class="absolute -bottom-32 right-1/4 w-[500px] h-[500px] bg-realty-gold/[0.03] rounded-full blur-[150px] pointer-events-none animate-float-slow" />

    <div class="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

      <div class="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">

        <!-- Left: Content -->
        <div class="lg:col-span-7">

          <div class="flex items-center gap-3 mb-6" data-aos="fade-up">
            <span class="w-10 h-px bg-gradient-to-r from-realty-gold/60 to-transparent" />
            <p class="text-white/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-medium">
              Get in Touch
            </p>
          </div>

          <h2
            class="neg font-display font-extrabold text-white leading-[1.05] text-[2.4rem] sm:text-[3.2rem] md:text-[4.2rem] lg:text-[5rem] xl:text-[5.5rem] mb-6"
            data-aos="fade-up"
          >
            Let's Write Your<br><span class="gradient-text-light">Next Chapter</span>
          </h2>

          <p
            class="text-white/35 text-[15px] md:text-[16px] leading-[1.85] max-w-[520px] mb-10"
            data-aos="fade-up"
            data-aos-delay="50"
          >
            Schedule a private consultation and take the first step toward your perfect property. Whether buying or selling, I'm here to guide every step.
          </p>

          <!-- CTA buttons -->
          <div class="flex flex-wrap items-center gap-4" data-aos="fade-up" data-aos-delay="100">
            <NuxtLink
              to="/contact"
              class="group inline-flex items-center justify-center gap-3 btn-glow text-white text-[11px]
                     font-display font-semibold tracking-[0.15em] uppercase px-6 sm:px-8 py-4 rounded-full w-full sm:w-auto"
            >
              Schedule Consultation
              <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </NuxtLink>
            <a
              href="tel:+17135550100"
              class="group inline-flex items-center gap-2 text-white/25 text-[11px] font-display
                     tracking-[0.12em] uppercase hover:text-white/60 transition-colors duration-300"
            >
              <svg class="w-4 h-4 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              (713) 555-0100
            </a>
          </div>
        </div>

        <!-- Right: Agent card -->
        <div class="lg:col-span-5" data-aos="fade-left" data-aos-delay="150">
          <div class="relative">
            <!-- Decorative border -->
            <div class="absolute -top-3 -right-3 w-32 h-32 border-r-2 border-t-2 border-realty-gold/20 rounded-tr-2xl pointer-events-none" />

            <div class="relative bg-white/[0.04] backdrop-blur-sm rounded-2xl p-7 md:p-8 border border-white/[0.06]">

              <div class="flex items-center gap-5 mb-6">
                <div class="relative">
                  <img
                    src="/images/agent-img2.png"
                    alt="Jordan Halstead"
                    class="w-16 h-16 rounded-xl object-cover"
                    loading="lazy"
                  />
                  <div class="absolute -bottom-1 -right-1 w-5 h-5 bg-realty-gold rounded-full flex items-center justify-center">
                    <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 class="neg font-display text-white font-semibold text-xl">Jordan Halstead</h3>
                  <p class="text-white/30 text-[10px] font-display tracking-[0.15em] uppercase">Luxury Real Estate Advisor</p>
                </div>
              </div>

              <div class="h-px w-full bg-white/[0.06] mb-6" />

              <!-- Stats -->
              <div class="grid grid-cols-3 gap-4 mb-6">
                <div class="cta-stat">
                  <span class="neg font-display font-bold text-white text-xl leading-none">$200M<span class="text-realty-gold text-sm">+</span></span>
                  <p class="text-white/20 text-[8px] font-display tracking-[0.15em] uppercase mt-1">Sales</p>
                </div>
                <div class="cta-stat border-l border-white/[0.06] pl-4">
                  <span class="neg font-display font-bold text-white text-xl leading-none">150<span class="text-realty-gold text-sm">+</span></span>
                  <p class="text-white/20 text-[8px] font-display tracking-[0.15em] uppercase mt-1">Families</p>
                </div>
                <div class="cta-stat border-l border-white/[0.06] pl-4">
                  <span class="neg font-display font-bold text-white text-xl leading-none">10<span class="text-realty-gold text-sm">yr</span></span>
                  <p class="text-white/20 text-[8px] font-display tracking-[0.15em] uppercase mt-1">Experience</p>
                </div>
              </div>

              <!-- Contact details -->
              <div class="space-y-3">
                <a href="mailto:jordan@halsteadrealty.com" class="flex items-center gap-3 text-white/35 hover:text-white/60 transition-colors duration-300">
                  <svg class="w-4 h-4 text-realty-gold/60" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  <span class="text-[12px] font-display tracking-wide">jordan@halsteadrealty.com</span>
                </a>
                <a href="tel:+17135550100" class="flex items-center gap-3 text-white/35 hover:text-white/60 transition-colors duration-300">
                  <svg class="w-4 h-4 text-realty-gold/60" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  <span class="text-[12px] font-display tracking-wide">(713) 555-0100</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-stat {
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.cta-stat:hover {
  transform: translateY(-3px);
}
</style>
