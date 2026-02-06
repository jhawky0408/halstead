<script setup lang="ts">
import type { Listing } from '~/composables/useListings'

const props = defineProps<{
  listing: Listing
  variant?: 'light' | 'dark'
}>()

const variant = computed(() => props.variant || 'light')
const isDark = computed(() => variant.value === 'dark')

const form = reactive({
  name: '',
  email: '',
  phone: '',
  message: '',
})

const submitted = ref(false)

const handleSubmit = () => {
  console.log('Lead form submitted:', { ...form, listing: props.listing.name })
  submitted.value = true
  setTimeout(() => {
    submitted.value = false
    form.name = ''
    form.email = ''
    form.phone = ''
    form.message = ''
  }, 4000)
}
</script>

<template>
  <section
    :id="variant === 'light' ? 'lead-form' : 'lead-form-bottom'"
    class="relative overflow-hidden"
    :class="isDark ? 'bg-realty-dark' : 'bg-realty-surface'"
  >
    <!-- Ambient glow -->
    <div
      class="absolute top-20 right-1/4 w-[500px] h-[500px] rounded-full blur-[180px] pointer-events-none"
      :class="isDark ? 'bg-realty-gold/[0.04]' : 'bg-realty-gold/[0.06]'"
    />

    <div class="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-20 md:py-28">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <!-- Left: Copy -->
        <div>
          <div class="flex items-center gap-3 mb-5" data-aos="fade-up">
            <div class="w-2 h-2 rounded-full bg-realty-gold" />
            <p
              class="text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-display font-medium"
              :class="isDark ? 'text-white/30' : 'text-realty-dark/30'"
            >
              Schedule a Tour
            </p>
          </div>

          <h2
            class="neg font-display font-extrabold leading-[1.05] text-[2rem] sm:text-[2.6rem] md:text-[3rem] lg:text-[3.4rem] mb-5"
            :class="isDark ? 'text-white' : 'text-realty-dark'"
            data-aos="fade-up"
            data-aos-delay="50"
          >
            {{ isDark ? "Don't Miss This" : 'Get the Full' }}
            <span :class="isDark ? 'gradient-text-light' : 'gradient-text'">
              {{ isDark ? 'Opportunity' : 'Details' }}
            </span>
          </h2>

          <p
            class="text-[15px] md:text-base leading-[1.85] max-w-md mb-8"
            :class="isDark ? 'text-white/35' : 'text-realty-dark/40'"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {{ isDark
              ? 'Properties like this don\'t last long. Submit your info and I\'ll reach out within the hour to schedule your private tour.'
              : 'Get exclusive access to floor plans, pricing details, and schedule a private walkthrough at your convenience.'
            }}
          </p>

          <!-- Trust signals -->
          <div class="flex flex-wrap gap-4" data-aos="fade-up" data-aos-delay="150">
            <div
              class="flex items-center gap-2 text-[11px] tracking-wide"
              :class="isDark ? 'text-white/25' : 'text-realty-dark/30'"
            >
              <svg class="w-4 h-4 text-realty-gold/60" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              No spam, ever
            </div>
            <div
              class="flex items-center gap-2 text-[11px] tracking-wide"
              :class="isDark ? 'text-white/25' : 'text-realty-dark/30'"
            >
              <svg class="w-4 h-4 text-realty-gold/60" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Response within 1 hour
            </div>
            <div
              class="flex items-center gap-2 text-[11px] tracking-wide"
              :class="isDark ? 'text-white/25' : 'text-realty-dark/30'"
            >
              <svg class="w-4 h-4 text-realty-gold/60" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
              </svg>
              Your info is private
            </div>
          </div>
        </div>

        <!-- Right: Form -->
        <div data-aos="fade-left" data-aos-delay="100">
          <div
            class="rounded-2xl p-7 md:p-9 border"
            :class="isDark
              ? 'bg-white/[0.04] backdrop-blur-sm border-white/[0.06]'
              : 'bg-white border-realty-dark/[0.06] shadow-card'"
          >
            <!-- Success state -->
            <div v-if="submitted" class="text-center py-8">
              <div class="w-14 h-14 mx-auto mb-4 rounded-full bg-realty-gold/10 flex items-center justify-center">
                <svg class="w-7 h-7 text-realty-gold" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3
                class="font-display font-bold text-xl mb-2"
                :class="isDark ? 'text-white' : 'text-realty-dark'"
              >
                You're On the List
              </h3>
              <p :class="isDark ? 'text-white/40' : 'text-realty-dark/40'" class="text-sm">
                I'll be in touch shortly to schedule your private tour.
              </p>
            </div>

            <!-- Form -->
            <form v-else @submit.prevent="handleSubmit" class="space-y-5">
              <div>
                <label
                  class="block text-[10px] tracking-[.2em] uppercase font-semibold mb-2"
                  :class="isDark ? 'text-white/40' : 'text-realty-dark/40'"
                >
                  Full Name
                </label>
                <input
                  v-model="form.name"
                  type="text"
                  required
                  placeholder="Your full name"
                  class="w-full rounded-lg px-4 py-3 text-sm transition-colors focus:outline-none"
                  :class="isDark
                    ? 'bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:border-realty-gold/50'
                    : 'bg-realty-surface border border-realty-dark/[0.08] text-realty-dark placeholder:text-realty-dark/25 focus:border-realty-gold/50'"
                />
              </div>

              <div class="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    class="block text-[10px] tracking-[.2em] uppercase font-semibold mb-2"
                    :class="isDark ? 'text-white/40' : 'text-realty-dark/40'"
                  >
                    Email
                  </label>
                  <input
                    v-model="form.email"
                    type="email"
                    required
                    placeholder="you@email.com"
                    class="w-full rounded-lg px-4 py-3 text-sm transition-colors focus:outline-none"
                    :class="isDark
                      ? 'bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:border-realty-gold/50'
                      : 'bg-realty-surface border border-realty-dark/[0.08] text-realty-dark placeholder:text-realty-dark/25 focus:border-realty-gold/50'"
                  />
                </div>
                <div>
                  <label
                    class="block text-[10px] tracking-[.2em] uppercase font-semibold mb-2"
                    :class="isDark ? 'text-white/40' : 'text-realty-dark/40'"
                  >
                    Phone
                  </label>
                  <input
                    v-model="form.phone"
                    type="tel"
                    placeholder="(555) 000-0000"
                    class="w-full rounded-lg px-4 py-3 text-sm transition-colors focus:outline-none"
                    :class="isDark
                      ? 'bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:border-realty-gold/50'
                      : 'bg-realty-surface border border-realty-dark/[0.08] text-realty-dark placeholder:text-realty-dark/25 focus:border-realty-gold/50'"
                  />
                </div>
              </div>

              <div>
                <label
                  class="block text-[10px] tracking-[.2em] uppercase font-semibold mb-2"
                  :class="isDark ? 'text-white/40' : 'text-realty-dark/40'"
                >
                  Message <span class="font-normal opacity-50">(Optional)</span>
                </label>
                <textarea
                  v-model="form.message"
                  rows="3"
                  placeholder="Any questions or preferred tour times?"
                  class="w-full rounded-lg px-4 py-3 text-sm transition-colors focus:outline-none resize-none"
                  :class="isDark
                    ? 'bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:border-realty-gold/50'
                    : 'bg-realty-surface border border-realty-dark/[0.08] text-realty-dark placeholder:text-realty-dark/25 focus:border-realty-gold/50'"
                />
              </div>

              <button
                type="submit"
                class="w-full btn-glow text-white text-[11px] font-display font-semibold tracking-[.15em] uppercase px-6 py-4 rounded-full transition-all"
              >
                Get Full Details & Schedule Tour
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
