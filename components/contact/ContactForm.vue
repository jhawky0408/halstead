<template>
  <section id="contact-form" class="relative bg-realty-cream overflow-hidden py-20 md:py-28 lg:py-32">

    <!-- Giant decorative "C." -->
    <div class="absolute top-16 -right-12 lg:right-0 pointer-events-none select-none overflow-hidden">
      <span class="neg font-display font-extrabold text-[12rem] sm:text-[16rem] md:text-[20rem] lg:text-[26rem] leading-none text-realty-dark/[0.018]">
        C.
      </span>
    </div>

    <div class="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

      <!-- Header -->
      <div class="mb-12 md:mb-16">
        <div class="flex items-center gap-3 mb-4" data-aos="fade-up">
          <div class="w-2 h-2 rounded-full bg-realty-gold" />
          <p class="text-realty-dark/30 text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium">
            Reach Out
          </p>
        </div>

        <h2 class="neg font-display font-extrabold text-realty-dark leading-[1.05] text-[2.4rem] sm:text-[3.2rem] md:text-[4.2rem] lg:text-[5rem]" data-aos="fade-up">
          Let's Start a <span class="gradient-text">Conversation</span>
        </h2>

        <div class="h-[2px] w-20 md:w-28 bg-realty-gold mt-8 md:mt-10 rounded-full" data-aos="fade-right" data-aos-delay="100" />
      </div>

      <!-- Grid: Form + Info -->
      <div class="grid lg:grid-cols-12 gap-10 lg:gap-12">

        <!-- Form column -->
        <div class="lg:col-span-7" data-aos="fade-right">
          <div class="relative bg-white rounded-2xl p-7 md:p-9 shadow-lg shadow-black/5 overflow-hidden">
            <!-- Gold accent line -->
            <div class="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-realty-gold via-realty-gold-light to-realty-gold-glow" />

            <form class="space-y-6">
              <div class="grid md:grid-cols-2 gap-5">
                <div>
                  <label class="text-realty-dark/40 text-[10px] tracking-[0.15em] uppercase font-display font-medium block mb-2">First Name</label>
                  <input
                    type="text"
                    class="w-full bg-realty-dark/[0.03] border border-realty-dark/[0.06] rounded-xl px-5 py-3.5 text-realty-dark text-sm placeholder:text-realty-dark/25 focus:outline-none focus:border-realty-gold/40 transition-colors"
                    placeholder="Jordan"
                  />
                </div>
                <div>
                  <label class="text-realty-dark/40 text-[10px] tracking-[0.15em] uppercase font-display font-medium block mb-2">Last Name</label>
                  <input
                    type="text"
                    class="w-full bg-realty-dark/[0.03] border border-realty-dark/[0.06] rounded-xl px-5 py-3.5 text-realty-dark text-sm placeholder:text-realty-dark/25 focus:outline-none focus:border-realty-gold/40 transition-colors"
                    placeholder="Johnson"
                  />
                </div>
              </div>

              <div>
                <label class="text-realty-dark/40 text-[10px] tracking-[0.15em] uppercase font-display font-medium block mb-2">Email</label>
                <input
                  type="email"
                  class="w-full bg-realty-dark/[0.03] border border-realty-dark/[0.06] rounded-xl px-5 py-3.5 text-realty-dark text-sm placeholder:text-realty-dark/25 focus:outline-none focus:border-realty-gold/40 transition-colors"
                  placeholder="name@example.com"
                />
              </div>

              <div>
                <label class="text-realty-dark/40 text-[10px] tracking-[0.15em] uppercase font-display font-medium block mb-2">Phone</label>
                <input
                  type="tel"
                  class="w-full bg-realty-dark/[0.03] border border-realty-dark/[0.06] rounded-xl px-5 py-3.5 text-realty-dark text-sm placeholder:text-realty-dark/25 focus:outline-none focus:border-realty-gold/40 transition-colors"
                  placeholder="(713) 555-0000"
                />
              </div>

              <div>
                <label class="text-realty-dark/40 text-[10px] tracking-[0.15em] uppercase font-display font-medium block mb-2">Subject</label>
                <select
                  class="w-full bg-realty-dark/[0.03] border border-realty-dark/[0.06] rounded-xl px-5 py-3.5 text-realty-dark text-sm focus:outline-none focus:border-realty-gold/40 transition-colors appearance-none"
                >
                  <option value="">Select a topic</option>
                  <option value="general">General Inquiry</option>
                  <option value="buying">Buying a Home</option>
                  <option value="selling">Selling a Home</option>
                  <option value="valuation">Property Valuation</option>
                  <option value="luxury">Luxury Homes</option>
                </select>
              </div>

              <div>
                <label class="text-realty-dark/40 text-[10px] tracking-[0.15em] uppercase font-display font-medium block mb-2">Message</label>
                <textarea
                  rows="5"
                  class="w-full bg-realty-dark/[0.03] border border-realty-dark/[0.06] rounded-xl px-5 py-3.5 text-realty-dark text-sm placeholder:text-realty-dark/25 focus:outline-none focus:border-realty-gold/40 transition-colors resize-none"
                  placeholder="Tell me about what you're looking for..."
                />
              </div>

              <button
                type="submit"
                class="group w-full inline-flex items-center justify-center gap-3 btn-glow text-white text-[11px]
                       font-display font-semibold tracking-[0.15em] uppercase px-8 py-4 rounded-full"
              >
                Send Message
                <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </form>
          </div>
        </div>

        <!-- Contact info column -->
        <div class="lg:col-span-5 space-y-5" data-aos="fade-left" data-aos-delay="150">

          <!-- Email card -->
          <div class="group bg-white rounded-2xl p-6 shadow-lg shadow-black/5 overflow-hidden relative">
            <div class="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-realty-gold via-realty-gold-light to-realty-gold-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-realty-gold/10 flex items-center justify-center shrink-0">
                <svg class="w-5 h-5 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              <div>
                <h3 class="neg font-display text-realty-dark font-semibold text-lg mb-1">Email Me</h3>
                <p class="text-realty-dark/35 text-[11px] font-display tracking-wide mb-2">For inquiries and appointments</p>
                <a href="mailto:jordan@halsteadrealty.com" class="text-realty-gold hover:text-realty-gold-deep text-sm font-display font-medium transition-colors">
                  jordan@halsteadrealty.com
                </a>
              </div>
            </div>
          </div>

          <!-- Phone card -->
          <div class="group bg-white rounded-2xl p-6 shadow-lg shadow-black/5 overflow-hidden relative">
            <div class="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-realty-gold via-realty-gold-light to-realty-gold-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-realty-gold/10 flex items-center justify-center shrink-0">
                <svg class="w-5 h-5 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
              </div>
              <div>
                <h3 class="neg font-display text-realty-dark font-semibold text-lg mb-1">Call Me</h3>
                <p class="text-realty-dark/35 text-[11px] font-display tracking-wide mb-2">Mon–Fri from 9am to 6pm</p>
                <a href="tel:+17135550100" class="text-realty-gold hover:text-realty-gold-deep text-sm font-display font-medium transition-colors">
                  (713) 555-0100
                </a>
              </div>
            </div>
          </div>

          <!-- Social card -->
          <div class="group bg-white rounded-2xl p-6 shadow-lg shadow-black/5 overflow-hidden relative">
            <div class="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-realty-gold via-realty-gold-light to-realty-gold-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-realty-gold/10 flex items-center justify-center shrink-0">
                <svg class="w-5 h-5 text-realty-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"/>
                </svg>
              </div>
              <div>
                <h3 class="neg font-display text-realty-dark font-semibold text-lg mb-1">Follow Me</h3>
                <p class="text-realty-dark/35 text-[11px] font-display tracking-wide mb-3">Stay updated on new listings</p>
                <div class="flex gap-2.5">
                  <a href="#" class="w-9 h-9 bg-realty-dark/[0.04] hover:bg-realty-gold rounded-lg flex items-center justify-center text-realty-dark/30 hover:text-white transition-all duration-300">
                    <IconInstagram class="w-4 h-4" />
                  </a>
                  <a href="#" class="w-9 h-9 bg-realty-dark/[0.04] hover:bg-realty-gold rounded-lg flex items-center justify-center text-realty-dark/30 hover:text-white transition-all duration-300">
                    <IconLinkedIn class="w-4 h-4" />
                  </a>
                  <a href="#" class="w-9 h-9 bg-realty-dark/[0.04] hover:bg-realty-gold rounded-lg flex items-center justify-center text-realty-dark/30 hover:text-white transition-all duration-300">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Response time note -->
          <div class="flex items-center gap-3 pt-2 pl-1">
            <div class="w-2 h-2 rounded-full bg-realty-gold animate-pulse" />
            <p class="text-realty-dark/30 text-[11px] font-display tracking-wide">
              Typically responds within 24 hours
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
